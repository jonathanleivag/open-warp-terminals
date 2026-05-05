const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const workspaceFile = process.argv[2];

if (!workspaceFile) {
  console.error("Pasa el archivo .code-workspace");
  process.exit(1);
}

const workspace = JSON.parse(fs.readFileSync(workspaceFile, "utf-8"));

const baseDir = path.dirname(workspaceFile);

workspace.folders.forEach(folder => {
  const folderPath = path.resolve(baseDir, folder.path);

  exec(`open -a Warp "${folderPath}"`);
});
