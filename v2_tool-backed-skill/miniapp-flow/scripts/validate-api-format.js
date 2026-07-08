#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return entry.isFile() && entry.name.endsWith(".md") ? [fullPath] : [];
  });
}

function hasAny(text, patterns) {
  return patterns.some((pattern) => pattern.test(text));
}

function checkFile(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const checks = [
    ["endpoint method/path", hasAny(text, [/\b(GET|POST|PUT|PATCH|DELETE)\b/i, /Method\s*\|.*Path/i, /方法.*路径/])],
    ["response shape", /code/i.test(text) && /message/i.test(text) && /data/i.test(text)],
    ["error codes", hasAny(text, [/error code/i, /错误码/, /\b4\d{4}\b/])],
    ["auth notes", hasAny(text, [/auth/i, /token/i, /鉴权/, /权限/])],
    ["DB mapping", hasAny(text, [/DB/i, /database/i, /table/i, /数据库/, /数据表/])],
  ];
  const missing = checks.filter(([, ok]) => !ok).map(([label]) => label);
  return { filePath, checks, missing };
}

function main() {
  const root = path.resolve(process.argv[2] || process.cwd());
  const stats = fs.existsSync(root) ? fs.statSync(root) : null;
  const apiTarget = stats && stats.isFile()
    ? root
    : fs.existsSync(path.join(root, "API"))
      ? path.join(root, "API")
      : root;
  const files = stats && stats.isFile() ? [apiTarget] : walk(apiTarget);

  if (files.length === 0) {
    console.error(`No API markdown files found in ${apiTarget}`);
    process.exit(1);
  }

  let failures = 0;
  console.log(`API format check: ${apiTarget}`);
  for (const result of files.map(checkFile)) {
    const relative = path.relative(root, result.filePath);
    if (result.missing.length > 0) failures += 1;
    console.log(`\n${result.missing.length === 0 ? "PASS" : "FAIL"} ${relative}`);
    for (const [label, ok] of result.checks) {
      console.log(`  ${ok ? "PASS" : "FAIL"} ${label}`);
    }
  }

  if (failures > 0) {
    console.error(`\n${failures} API document(s) need contract details.`);
    process.exit(1);
  }
}

main();
