#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "../..");
let failed = 0;

function error(msg) {
  console.error(`ERROR: ${msg}`);
  failed = 1;
}

function ok(msg) {
  console.log(`OK ${msg}`);
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function parseFrontmatter(text, rel) {
  if (!text.startsWith("---")) {
    error(`${rel}: missing YAML frontmatter`);
    return null;
  }
  const end = text.indexOf("---", 3);
  if (end < 0) {
    error(`${rel}: unclosed frontmatter`);
    return null;
  }
  return text.slice(3, end);
}

console.log("==> JSON manifests");
for (const rel of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
  if (!exists(rel)) {
    error(`missing ${rel}`);
    continue;
  }
  try {
    const data = JSON.parse(read(rel));
    if (typeof data.name !== "string" || !data.name) {
      error(`${rel}: missing string 'name'`);
      continue;
    }
    if (data.name !== "reasoning-board") {
      error(`${rel}: name must be 'reasoning-board' (got ${JSON.stringify(data.name)})`);
      continue;
    }
    ok(rel);
  } catch (e) {
    error(`${rel}: invalid JSON (${e.message})`);
  }
}

console.log("==> Skill frontmatter");
const skillsDir = path.join(root, "skills");
if (fs.existsSync(skillsDir)) {
  for (const dir of fs.readdirSync(skillsDir)) {
    const rel = path.join("skills", dir, "SKILL.md");
    if (!exists(rel)) {
      error(`missing ${rel}`);
      continue;
    }
    const fm = parseFrontmatter(read(rel), rel);
    if (!fm) continue;
    if (!/^name:\s*\S+/m.test(fm) || !/description:/m.test(fm)) {
      error(`${rel}: need name and description`);
      continue;
    }
    ok(rel);
  }
}

console.log("==> Agent frontmatter");
const agentsDir = path.join(root, "agents");
if (fs.existsSync(agentsDir)) {
  for (const file of fs.readdirSync(agentsDir).filter((f) => f.endsWith(".md"))) {
    const rel = path.join("agents", file);
    const fm = parseFrontmatter(read(rel), rel);
    if (!fm) continue;
    if (!/^name:\s*\S+/m.test(fm) || !/description:/m.test(fm)) {
      error(`${rel}: need name and description`);
      continue;
    }
    ok(rel);
  }
}

console.log("==> Command frontmatter");
const commandsDir = path.join(root, "commands");
if (fs.existsSync(commandsDir)) {
  for (const file of fs.readdirSync(commandsDir).filter((f) => f.endsWith(".md"))) {
    const rel = path.join("commands", file);
    const fm = parseFrontmatter(read(rel), rel);
    if (!fm) continue;
    if (!/name:/m.test(fm) || !/description:/m.test(fm)) {
      error(`${rel}: need name and description`);
      continue;
    }
    ok(rel);
  }
}

console.log("==> Required docs");
for (const rel of ["README.md", "LICENSE", "CONTRIBUTING.md", "SECURITY.md"]) {
  if (!exists(rel)) error(`missing ${rel}`);
  else ok(rel);
}

if (failed) {
  console.error("FAILED plugin validation");
  process.exit(1);
}
console.log("PASSED plugin validation");
