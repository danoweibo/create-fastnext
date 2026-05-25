#!/usr/bin/env node

import { execSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import * as readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── ANSI ─────────────────────────────────────────────────────────────────────

const C = {
	reset: "\x1b[0m",
	bold: "\x1b[1m",
	dim: "\x1b[2m",
	green: "\x1b[32m",
	cyan: "\x1b[36m",
	yellow: "\x1b[33m",
	red: "\x1b[31m",
	magenta: "\x1b[35m",
};

const bold = (s: string) => `${C.bold}${s}${C.reset}`;
const dim = (s: string) => `${C.dim}${s}${C.reset}`;
const green = (s: string) => `${C.green}${s}${C.reset}`;
const cyan = (s: string) => `${C.cyan}${s}${C.reset}`;
const yellow = (s: string) => `${C.yellow}${s}${C.reset}`;
const red = (s: string) => `${C.red}${s}${C.reset}`;

// ─── ASCII ────────────────────────────────────────────────────────────────────

const ASCII = `
███████╗ █████╗ ███████╗████████╗███╗   ██╗███████╗██╗  ██╗████████╗
██╔════╝██╔══██╗██╔════╝╚══██╔══╝████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝
█████╗  ███████║███████╗   ██║   ██╔██╗ ██║█████╗   ╚███╔╝    ██║   
██╔══╝  ██╔══██║╚════██║   ██║   ██║╚██╗██║██╔══╝   ██╔██╗    ██║   
██║     ██║  ██║███████║   ██║   ██║ ╚████║███████╗██╔╝ ██╗   ██║   
╚═╝     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  
`;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toKebabCase(str: string): string {
	return str
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.replace(/[\s_]+/g, "-")
		.toLowerCase();
}

function toPascalCase(str: string): string {
	return str
		.replace(/[-_](.)/g, (_, c: string) => c.toUpperCase())
		.replace(/^(.)/, (_, c: string) => c.toUpperCase());
}

function toLower(str: string): string {
	return toKebabCase(str).replace(/-/g, "");
}

function generateSecret(length = 32): string {
	const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	return Array.from({ length }, () =>
		chars.charAt(Math.floor(Math.random() * chars.length))
	).join("");
}

function prompt(rl: readline.Interface, question: string): Promise<string> {
	return new Promise((resolve) => rl.question(question, resolve));
}

async function confirm(rl: readline.Interface, question: string, defaultYes = true): Promise<boolean> {
	const hint = defaultYes ? "Y/n" : "y/N";
	const answer = await prompt(rl, `${question} ${dim(`(${hint})`)} `);
	if (!answer.trim()) return defaultYes;
	return answer.trim().toLowerCase().startsWith("y");
}

// ─── File processing ──────────────────────────────────────────────────────────

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "dist", ".turbo", ".expo"]);
const SKIP_REPLACE_EXT = new Set([".png", ".ico", ".jpg", ".jpeg", ".gif", ".webp", ".woff", ".woff2", ".ttf", ".eot"]);

function applyReplacements(
	content: string,
	appName: string,
	appNameLower: string,
	appNamePascal: string,
	secret: string
): string {
	return content
		.replaceAll("{{APP_NAME}}", appNamePascal)
		.replaceAll("{{APP_NAME_LOWER}}", appNameLower)
		.replaceAll("{{APP_NAME_KEBAB}}", appName)
		.replaceAll("{{DEPLOYMENT_SERVER_URL}}", `https://${appName}-server.onrender.com`)
		.replaceAll("{{DEPLOYMENT_ADMIN_URL}}", `https://${appName}-admin.vercel.app`)
		.replaceAll("{{DEPLOYMENT_WEB_URL}}", `https://${appName}.vercel.app`)
		.replaceAll("{{DEPLOYMENT_APP_URL}}", `https://${appName}-app.vercel.app`)
		.replaceAll("{{BETTER_AUTH_SECRET}}", secret)
		.replaceAll("{{DATABASE_URL}}", `postgresql://postgres:password@localhost:5432/${appNameLower}`);
}

function copyDir(src: string, dst: string, replacer: (s: string) => string) {
	fs.mkdirSync(dst, { recursive: true });

	for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
		if (SKIP_DIRS.has(entry.name)) continue;

		const srcPath = path.join(src, entry.name);
		const dstPath = path.join(dst, entry.name);

		if (entry.isDirectory()) {
			copyDir(srcPath, dstPath, replacer);
		} else {
			const ext = path.extname(entry.name).toLowerCase();
			if (SKIP_REPLACE_EXT.has(ext)) {
				fs.copyFileSync(srcPath, dstPath);
			} else {
				try {
					const content = fs.readFileSync(srcPath, "utf-8");
					fs.writeFileSync(dstPath, replacer(content), "utf-8");
				} catch {
					fs.copyFileSync(srcPath, dstPath);
				}
			}
		}
	}
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
	const args = process.argv.slice(2);
	const appArg = args[0];

	console.log(cyan(ASCII));
	console.log(`  ${bold("create-fastnext")} ${dim("v0.1.0")}`);
	console.log(`  ${dim("Scaffold a production-ready turborepo monorepo")}`);
	console.log("");

	if (!appArg || appArg === "--help" || appArg === "-h") {
		console.log(`  ${bold("Usage:")} npx create-fastnext ${cyan("<app-name>")}`);
		console.log("");
		console.log(`  ${bold("Examples:")}`);
		console.log(`    npx create-fastnext ${dim("my-app")}`);
		console.log(`    npx create-fastnext ${dim("acme-platform")}`);
		console.log("");
		process.exit(appArg ? 0 : 1);
	}

	const appName = toKebabCase(appArg);
	const appNameLower = toLower(appArg);
	const appNamePascal = toPascalCase(appArg);
	const secret = generateSecret(32);
	const targetDir = path.resolve(process.cwd(), appName);
	const templateDir = path.resolve(__dirname, "../template");

	if (fs.existsSync(targetDir)) {
		console.log(`  ${red("✗")} Directory ${bold(appName)} already exists.`);
		process.exit(1);
	}

	if (!fs.existsSync(templateDir)) {
		console.log(`  ${red("✗")} Template not found. This is a bug — please report it.`);
		process.exit(1);
	}

	console.log(`  Creating ${bold(appNamePascal)} ${dim(`→ ${targetDir}`)}`);
	console.log("");

	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout,
	});

	const initGit = await confirm(rl, `  ${cyan("?")} Initialize a git repository?`);
	const installDeps = await confirm(rl, `  ${cyan("?")} Install dependencies with pnpm?`);

	rl.close();
	console.log("");

	// Copy template
	process.stdout.write(`  ${dim("→")} Scaffolding project files...`);
	const replacer = (content: string) =>
		applyReplacements(content, appName, appNameLower, appNamePascal, secret);
	copyDir(templateDir, targetDir, replacer);
	process.stdout.write(`\r  ${green("✓")} Project files created          \n`);

	// Git
	if (initGit) {
		process.stdout.write(`  ${dim("→")} Initializing git repository...`);
		try {
			execSync("git init", { cwd: targetDir, stdio: "pipe" });
			execSync("git add -A", { cwd: targetDir, stdio: "pipe" });
			execSync('git commit -m "Initial commit from create-fastnext"', {
				cwd: targetDir,
				stdio: "pipe",
			});
			process.stdout.write(`\r  ${green("✓")} Git repository initialized     \n`);
		} catch {
			process.stdout.write(`\r  ${yellow("⚠")} Git init failed — run it manually\n`);
		}
	}

	// Install
	if (installDeps) {
		process.stdout.write(`  ${dim("→")} Installing dependencies...`);
		try {
			execSync("pnpm install", { cwd: targetDir, stdio: "pipe" });
			process.stdout.write(`\r  ${green("✓")} Dependencies installed         \n`);
		} catch {
			process.stdout.write(`\r  ${yellow("⚠")} pnpm install failed — run it manually\n`);
		}
	}

	// Done
	console.log("");
	console.log(`  ${green("🎉 Ready!")} ${bold(appNamePascal)} is scaffolded.`);
	console.log("");
	console.log(`  ${bold("Next steps:")}`);
	console.log(`    ${dim("1.")} cd ${bold(appName)}`);
	if (!installDeps) {
		console.log(`    ${dim("2.")} ${bold("pnpm install")}`);
	}
	console.log(`    ${dim(installDeps ? "2." : "3.")} Set up ${bold("Supabase")} and update ${bold("DATABASE_URL")} in ${dim("apps/server/.env")}`);
	console.log(`    ${dim(installDeps ? "3." : "4.")} Run schema from ${dim("packages/db/src/schema")} in Supabase SQL editor`);
	console.log(`    ${dim(installDeps ? "4." : "5.")} Start developing:`);
	console.log(`         ${dim("pnpm dev:admin")}    ${dim("→ admin + server")}`);
	console.log(`         ${dim("pnpm dev:web")}      ${dim("→ web + server")}`);
	console.log(`         ${dim("pnpm dev:mobile")}   ${dim("→ mobile + server")}`);
	console.log(`         ${dim("pnpm dev:api")}      ${dim("→ server only")}`);
	console.log("");
	console.log(`  ${dim("Generated BETTER_AUTH_SECRET:")} ${dim(secret)}`);
	console.log(`  ${dim("(already written to apps/server/.env)")}`);
	console.log("");
}

main().catch((err) => {
	console.error(red(`\n  ✗ ${String(err)}`));
	process.exit(1);
});
