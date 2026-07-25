#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.resolve(__dirname, "../..");
let failed = 0;

function error(msg) {
  console.error(`ERROR: ${msg}`);
  failed = 1;
}

function listFiles() {
  try {
    const out = execSync("git ls-files", { cwd: root, encoding: "utf8" });
    return out.split(/\r?\n/).filter(Boolean);
  } catch {
    const walk = (dir, acc = []) => {
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.name === ".git" || ent.name === "node_modules") continue;
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) walk(p, acc);
        else acc.push(path.relative(root, p).split(path.sep).join("/"));
      }
      return acc;
    };
    return walk(root);
  }
}

const allowlisted = new Set([
  ".github/scripts/check-public-ready.js",
  ".github/scripts/check-public-ready.sh",
  ".github/scripts/validate-plugin.js",
  ".github/scripts/validate-plugin.sh",
  "SECURITY.md",
]);

const patterns = [
  { name: "aws-access-key", re: /AKIA[0-9A-Z]{16}/ },
  { name: "github-pat", re: /ghp_[A-Za-z0-9]{20,}/ },
  { name: "github-oauth", re: /gho_[A-Za-z0-9]{20,}/ },
  { name: "github-fine-grained", re: /github_pat_[A-Za-z0-9_]{20,}/ },
  { name: "slack-token", re: /xox[baprs]-[A-Za-z0-9-]{10,}/ },
  { name: "private-key", re: /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/ },
  { name: "unix-home-path", re: /\/Users\/[^/\s"]+\// },
  { name: "linux-home-path", re: /\/home\/[^/\s"]+\// },
  { name: "windows-user-path", re: /[A-Za-z]:\\Users\\/i },
  { name: "gmail", re: /[A-Za-z0-9._%+-]+@gmail\.com/i },
  { name: "yahoo", re: /[A-Za-z0-9._%+-]+@yahoo\.com/i },
  { name: "hotmail", re: /[A-Za-z0-9._%+-]+@hotmail\.com/i },
  { name: "intl-phone", re: /\+[0-9]{10,15}/ },
];

const frenchHint = /\b(vous devez|il faut|Objectif :|Avant de répondre)\b/;

const skipExt = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".pdf", ".zip"]);

for (const rel of listFiles()) {
  if (allowlisted.has(rel)) continue;
  if (rel === "LICENSE" || rel === ".gitignore") continue;
  const ext = path.extname(rel).toLowerCase();
  if (skipExt.has(ext)) continue;
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) continue;
  let text;
  try {
    text = fs.readFileSync(abs, "utf8");
  } catch {
    continue;
  }
  if (!text) continue;

  for (const { name, re } of patterns) {
    if (re.test(text)) {
      const lines = text.split(/\r?\n/);
      const hits = [];
      lines.forEach((line, i) => {
        if (re.test(line)) hits.push(`${i + 1}: ${line.slice(0, 160)}`);
      });
      error(`${rel} matches ${name}\n${hits.slice(0, 5).join("\n")}`);
    }
  }
}

for (const rel of listFiles()) {
  if (!rel.startsWith("skills/") && !rel.startsWith("agents/") && !rel.startsWith("commands/")) {
    continue;
  }
  if (!rel.endsWith(".md")) continue;
  const text = fs.readFileSync(path.join(root, rel), "utf8");
  if (frenchHint.test(text)) {
    error(`${rel} appears to contain non-English instruction fragments; keep public plugin content in English`);
  }
}

if (failed) {
  console.error("FAILED public-ready checks");
  process.exit(1);
}
console.log("PASSED public-ready checks");
