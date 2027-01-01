import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { verifyBuild } from "../scripts/verify-web-release.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "codebook-release-"));
const out = path.join(root, "dist-web");
try {
    assert.ok(verifyBuild(root).errors.length);
    fs.mkdirSync(path.join(out, "assets"), { recursive: true });
    fs.writeFileSync(path.join(out, "index.html"), '<script type="module" src="./assets/app.js"></script><link rel="stylesheet" href="/assets/app.css">');
    fs.writeFileSync(path.join(out, "assets/app.js"), 'console.log("ready");');
    fs.writeFileSync(path.join(out, "assets/app.css"), "body{}");
    let report = verifyBuild(root);
    assert.deepEqual(report.errors, []);
    assert.ok(report.initialGzip > 0);
    assert.equal(report.count, 3);

    // Fabricated test data only; never use real credentials in tests.
    const fake = "sb_" + "secret_" + "0".repeat(30);
    fs.writeFileSync(path.join(out, "assets/app.js"), fake);
    report = verifyBuild(root);
    assert.ok(report.errors.some(error => error.includes("Supabase secret")));
    assert.ok(!JSON.stringify(report).includes(fake));

    const jwt = [
        Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url"),
        Buffer.from(JSON.stringify({ role: "service_role" })).toString("base64url"),
        "not_a_real_signature"
    ].join(".");
    fs.writeFileSync(path.join(out, "assets/app.js"), jwt);
    assert.ok(verifyBuild(root).errors.some(error => error.includes("service-role JWT")));
    fs.writeFileSync(path.join(out, "assets/app.js"), "console.log('ok')");
    fs.unlinkSync(path.join(out, "assets/app.css"));
    assert.ok(verifyBuild(root).errors.some(error => error.includes("Missing local asset")));
    fs.writeFileSync(path.join(out, ".env"), "DUMMY=test");
    assert.ok(verifyBuild(root).errors.some(error => error.includes("Unexpected private/backup")));
    console.log("PASS: Release verification fixtures.");
} finally {
    fs.rmSync(root, { recursive: true, force: true });
}
