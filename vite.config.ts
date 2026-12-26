import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    solid({ start: true, ssr: true }),
    {
      name: "prerender",
      buildApp: {
        order: "post",
        async handler(builder) {
          // A custom buildApp hook takes over the SSR build after Solid builds the client.
          await builder.build(builder.environments.ssr);
          const { handleRequest } = await import(new URL("./dist/server/server.js", import.meta.url).href);
          for (const path of ["/", "/about/"]) {
            const response = await handleRequest(new Request(`http://localhost${path}`), { renderMode: "async" });
            if (!response.ok) throw new Error(`Failed to render ${path}: ${response.status}`);
            const dir = join("dist/client", path);
            await mkdir(dir, { recursive: true });
            await writeFile(join(dir, "index.html"), await response.text());
          }
        }
      }
    }
  ],
  css: {
    preprocessorOptions: {
      scss: { loadPaths: [resolve("src")] }
    }
  }
});
