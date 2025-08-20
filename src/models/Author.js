const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("../utils/dataStore");


const FILE = "authors.json";


class Author {
    static async getAll() {
        return readJSON(FILE);
    }


    static async getById(id) {
        const items = await readJSON(FILE);
        return items.find((a) => a.id === id);
    }


    static validate(payload, { partial = false } = {}) {
        const errors = [];
        if (!partial && !payload.name) errors.push("name is required");
        return { isValid: errors.length === 0, errors };
    }


    static async create(data) {
        const items = await readJSON(FILE);
        const now = new Date().toISOString();
        const newItem = {
            id: uuidv4(),
            name: data.name,
            birthYear: data.birthYear || null,
            nationality: data.nationality || "",
            biography: data.biography || "",
            createdAt: now
        };
        items.push(newItem);
        await writeJSON(FILE, items);
        return newItem;
    }


    static async update(id, data) {
        const items = await readJSON(FILE);
        const idx = items.findIndex((a) => a.id === id);
        if (idx === -1) return null;
        items[idx] = { ...items[idx], ...data };
        await writeJSON(FILE, items);
        return items[idx];
    }


    static async delete(id) {
        const items = await readJSON(FILE);
        const idx = items.findIndex((a) => a.id === id);
        if (idx === -1) return false;
        items.splice(idx, 1);
        await writeJSON(FILE, items);
        return true;
    }
}


module.exports = Author;