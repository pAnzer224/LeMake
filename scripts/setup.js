#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

console.log("🚀 Resume Template Maker Setup");
console.log("==============================");

// Check if package.json exists
if (!fs.existsSync("package.json")) {
  console.error(
    "❌ package.json not found. Please run this script from the project root directory."
  );
  process.exit(1);
}

// Check if node_modules exists
if (!fs.existsSync("node_modules")) {
  console.log("📦 Installing dependencies...");
  const { execSync } = require("child_process");
  try {
    execSync("npm install", { stdio: "inherit" });
    console.log("✅ Dependencies installed successfully!");
  } catch (error) {
    console.error("❌ Failed to install dependencies:", error.message);
    process.exit(1);
  }
} else {
  console.log("✅ Dependencies already installed");
}

// Check if .env.local exists, if not create a basic one
if (!fs.existsSync(".env.local")) {
  console.log("📝 Creating .env.local file...");
  fs.writeFileSync(
    ".env.local",
    "# Resume Template Maker Environment Variables\n\n# Add any custom environment variables here\n"
  );
  console.log("✅ .env.local created");
} else {
  console.log("✅ .env.local already exists");
}

console.log("\n🎉 Setup complete!");
console.log("\nNext steps:");
console.log('1. Run "npm run dev" to start the development server');
console.log("2. Open http://localhost:3000 in your browser");
console.log("3. Start creating your resume!");
console.log(
  "\n📚 Documentation: See README.md for detailed usage instructions"
);
