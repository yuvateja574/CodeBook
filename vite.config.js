
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function createProxy() {

    return {

        "/api/codebook": {

            target: "http://127.0.0.1:8001",

            changeOrigin: true,

            rewrite: path =>
                path.replace(/^\/api\/codebook/, ""),

            configure: proxy => {

                proxy.on("proxyReq", proxyReq => {

                    proxyReq.removeHeader(
                        "X-CodeBook-Token"
                    );

                    const token =
                        process.env.CODEBOOK_SESSION_TOKEN;

                    if (token) {

                        proxyReq.setHeader(
                            "X-CodeBook-Token",
                            token
                        );
                    }
                });
            }
        }
    };
}

export default defineConfig({

    plugins: [react()],

    base: "./",

    server: {

        host: "127.0.0.1",

        port: 5173,

        strictPort: true,

        cors: false,

        proxy: createProxy()
    },

    preview: {

        host: "127.0.0.1",

        port: 5173,

        strictPort: true,

        cors: false,

        proxy: createProxy()
    },

    build: {

        minify: "esbuild",

        cssCodeSplit: true,

        sourcemap: false
    }
});
