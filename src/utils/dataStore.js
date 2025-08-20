const fs = require("fs").promises;
const path = require("path");

const dataDir = path.join(process.cwd(), "data");

async function ensureDataDir() {
    await fs.mkdir(dataDir, { recursive: true });
}

async function readJSON(file) {
    const filePath = path.join(dataDir, file);
    try {
        await ensureDataDir();
        const raw = await fs.readFile(filePath, "utf8");
        try {
            return JSON.parse(raw || "[]");
        } catch (parseErr) {
            console.error("[JSON parse error]", parseErr);
            throw new Error(`Invalid JSON in ${file}`);
        }
    } catch (err) {
        if (err.code === "ENOENT") {
            return [];
        }
        throw err;
    }
}

async function writeJSON(file, data) {
    const filePath = path.join(dataDir, file);
    await ensureDataDir();
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { readJSON, writeJSON };
