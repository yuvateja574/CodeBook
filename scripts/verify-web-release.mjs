import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const patterns = [
    ["Google API key-like value", /AIza[0-9A-Za-z_-]{35}/],
    ["OpenAI key-like value", /\bsk-(?:proj-|svcacct-)?[0-9A-Za-z_-]{20,}/],
    ["Supabase secret key-like value", /\bsb_secret_[0-9A-Za-z_-]{12,}/],
    ["Private key header", /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
    ["Credential-bearing database URI", /postgres(?:ql)?:\/\/[^\s"'<>@/]+:[^\s"'<>@/]+@/i]
];
const textExtensions = /\.(?:js|mjs|cjs|css|html|json|txt|map|svg|xml|webmanifest)$/i;
const privateFile = /(?:^|\/)(?:\.env(?:\..*)?|.*\.(?:pem|p12|pfx|key|zip|bak))$/i;

function hasServiceRoleJwt(text) {
    for (const match of text.matchAll(/\beyJ[A-Za-z0-9_-]{8,}\.(eyJ[A-Za-z0-9_-]{8,})\.[A-Za-z0-9_-]{8,}\b/g)) {
        try {
            const data = JSON.parse(Buffer.from(match[1], "base64url").toString("utf8"));
            if (data.role === "service_role") return true;
        } catch { /* not a decodable JWT */ }
    }
    return false;
}

export function verifyBuild(projectRoot) {
    const root = path.resolve(projectRoot, "dist-web");
    const errors = [], warnings = [];
    const files = new Map();
    let totalBytes = 0;
    const scripts = [];
    let initialGzip = 0;
    function visit(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            const relative = path.relative(root, full).split(path.sep).join("/");
            if (entry.isSymbolicLink()) {
                errors.push("Unexpected symlink: " + relative);
                continue;
            }
            if (entry.isDirectory()) { visit(full); continue; }
            if (!entry.isFile()) continue;
            const bytes = fs.readFileSync(full);
            files.set(relative, bytes.length);
            totalBytes += bytes.length;
            if (privateFile.test(relative)) errors.push("Unexpected private/backup file: " + relative);
            if (/\.map$/i.test(relative)) warnings.push("Source map published: " + relative);
            if (/\.(?:js|mjs|cjs)$/i.test(relative)) scripts.push({ path: relative, bytes: bytes.length, gzip: gzipSync(bytes).length });
            if (!textExtensions.test(relative) && !privateFile.test(relative)) continue;
            const text = bytes.toString("utf8");
            for (const [label, pattern] of patterns) {
                if (pattern.test(text)) errors.push(label + " detected in " + relative);
            }
            if (hasServiceRoleJwt(text)) errors.push("Supabase service-role JWT detected in " + relative);
        }
    }
    if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
        errors.push("dist-web directory missing. Run npm run build:web first.");
    } else if (fs.lstatSync(root).isSymbolicLink()) {
        errors.push("dist-web must be a regular directory.");
    } else {
        visit(root);
        if (!files.has("index.html")) {
            errors.push("dist-web/index.html missing.");
        } else {
            const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
            const initial = new Set();
            for (const tag of html.matchAll(/<(script|link)\b[^>]*>/gi)) {
                const kind = tag[1].toLowerCase();
                const attr = tag[0].match(kind === "script" ? /\bsrc\s*=\s*["']([^"']+)["']/i : /\bhref\s*=\s*["']([^"']+)["']/i);
                if (!attr) continue;
                if (kind === "link" && !/\brel\s*=\s*["'](?:stylesheet|modulepreload|preload|icon|shortcut icon|manifest)["']/i.test(tag[0])) continue;
                const raw = attr[1];
                if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw)) continue;
                let target;
                try {
                    target = decodeURIComponent(new URL(raw, "https://example.invalid/").pathname).replace(/^\/+/, "");
                } catch {
                    errors.push("Invalid local asset reference in index.html");
                    continue;
                }
                if (!files.has(target)) {
                    errors.push("Missing local asset referenced in index.html: " + target);
                } else if (/\.(?:js|mjs|cjs)$/i.test(target)) {
                    initial.add(target);
                }
            }
            if (initial.size === 0) warnings.push("No local JavaScript entry reference detected.");
            initialGzip = scripts.filter(item => initial.has(item.path)).reduce((sum, item) => sum + item.gzip, 0);
            if (initialGzip > 400 * 1024) warnings.push("Initial referenced JS exceeds 400 KiB gzip (review startup budget).");
        }
    }
    scripts.sort((a, b) => b.bytes - a.bytes);
    const vercel = path.join(projectRoot, "vercel.json");
    if (fs.existsSync(vercel)) {
        try {
            const config = JSON.parse(fs.readFileSync(vercel, "utf8"));
            if (config.buildCommand !== undefined && config.buildCommand !== "npm run build:web") warnings.push("Review vercel.json buildCommand against npm run build:web.");
            if (config.outputDirectory !== undefined && config.outputDirectory !== "dist-web") warnings.push("Review vercel.json outputDirectory against dist-web.");
        } catch { errors.push("vercel.json could not be parsed."); }
    }
    return { errors, warnings, count: files.size, totalBytes, scripts, initialGzip };
}

function main() {
    const cwd = process.cwd();
    const report = verifyBuild(cwd);
    const required = ["verify-achievements.mjs", "verify-flashcards.mjs", "verify-interviews.mjs", "verify-study-planner.mjs"];
    for (const name of [...required, "verify-quizzes.mjs"]) {
        if (!fs.existsSync(path.join(cwd, "tests", name))) {
            (required.includes(name) ? report.errors : report.warnings).push("Test script not found: " + name);
        }
    }
    const tracked = spawnSync("git", ["ls-files", "-z"], { cwd, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
    if (tracked.status === 0) {
        const sensitive = tracked.stdout.split("\0").filter(name => privateFile.test(name) && !/\.env\.(?:example|sample|template)$/i.test(name));
        for (const name of sensitive) report.warnings.push("Review tracked private/backup filename before push: " + name);
    } else report.warnings.push("Git tracked-file check unavailable.");
    const kib = n => (n / 1024).toFixed(1) + " KiB";
    console.log("\nCodeBook web release verification");
    console.log("Build files:", report.count);
    console.log("Total build:", kib(report.totalBytes));
    console.log("Directly referenced JS:", kib(report.initialGzip), "gzip estimate");
    console.log("Largest JS assets (raw / gzip estimate):");
    for (const item of report.scripts.slice(0, 5)) console.log("  " + item.path + ": " + kib(item.bytes) + " / " + kib(item.gzip));
    for (const warning of report.warnings) console.warn("WARNING:", warning);
    for (const error of report.errors) console.error("FAIL:", error);
    if (report.errors.length) { process.exitCode = 1; return; }
    console.log("PASS: Build files and configured credential patterns checked.");
    console.log("This is not a full security audit or a browser performance measurement.");
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
