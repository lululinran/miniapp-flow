#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function exists(target) {
  return fs.existsSync(target);
}

function hasJsFile(dir) {
  if (!exists(dir)) return false;
  return fs.readdirSync(dir).some((name) => /\.(js|ts)$/.test(name));
}

function findServerRoot(root) {
  const serverDir = path.join(root, "server");
  return exists(serverDir) ? serverDir : root;
}

function main() {
  const root = path.resolve(process.argv[2] || process.cwd());
  const serverRoot = findServerRoot(root);
  const appDir = path.join(serverRoot, "app");
  const checks = [
    ["package.json", exists(path.join(serverRoot, "package.json"))],
    ["app/", exists(appDir)],
    ["app/controller", hasJsFile(path.join(appDir, "controller"))],
    ["app/service", hasJsFile(path.join(appDir, "service"))],
    ["app/router.js or app/router/", exists(path.join(appDir, "router.js")) || exists(path.join(appDir, "router"))],
    ["config/config.default.js", exists(path.join(serverRoot, "config", "config.default.js"))],
    ["test/", exists(path.join(serverRoot, "test")) || exists(path.join(root, "test"))],
  ];

  const missing = checks.filter(([, ok]) => !ok).map(([label]) => label);

  console.log(`Egg.js structure check: ${serverRoot}`);
  for (const [label, ok] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  }

  if (missing.length > 0) {
    console.error(`\nMissing or incomplete structure: ${missing.join(", ")}`);
    process.exit(1);
  }
}

main();
