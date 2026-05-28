import archiver from "archiver";
import { createWriteStream } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../../");
const distDir = path.join(root, "artifacts/likeme-salon/dist");
const outputPath = path.join(root, "likeme-beauty-salon.zip");

const output = createWriteStream(outputPath);
const archive = archiver("zip", { zlib: { level: 9 } });

output.on("close", () => {
  const mb = (archive.pointer() / 1024 / 1024).toFixed(1);
  console.log(`✅ ZIP created: likeme-beauty-salon.zip (${mb} MB)`);
});

archive.on("warning", (err) => {
  if (err.code !== "ENOENT") throw err;
});

archive.on("error", (err) => { throw err; });

archive.pipe(output);
archive.directory(distDir, false);
await archive.finalize();
