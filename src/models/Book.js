const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("../utils/dataStore");
const path = require("path");


const BOOKS = "books.json";
const AUTHORS = "authors.json";
const CATEGORIES = "categories.json";


class Book {
    static async getAll({ authorId, categoryId, search } = {}) {
        let items = await readJSON(BOOKS);


        if (authorId) items = items.filter((b) => b.authorId === authorId);
        if (categoryId) items = items.filter((b) => b.categoryId === categoryId);


        if (search) {
            const s = String(search).toLowerCase();
            const authors = await readJSON(AUTHORS);
            const authorNameById = new Map(authors.map(a => [a.id, (a.name || "").toLowerCase()]));


            items = items.filter((b) => {
                const titleMatch = (b.title || "").toLowerCase().includes(s);
                const isbnMatch = (b.isbn || "").toLowerCase().includes(s);
                const authorName = authorNameById.get(b.authorId) || "";
                const authorMatch = authorName.includes(s);
                return titleMatch || isbnMatch || authorMatch;
            });
        }


        return items;
    }
    static async getById(id) {
        const items = await readJSON(BOOKS);
        return items.find((b) => b.id === id);
    }


    static async create(data) {
        const items = await readJSON(BOOKS);
        const now = new Date().toISOString();
        const newItem = {
            id: uuidv4(),
            title: data.title,
            isbn: data.isbn || "",
            authorId: data.authorId,
            categoryId: data.categoryId,
            publishedYear: data.publishedYear || null,
            availableCopies: data.availableCopies ?? 0,
            totalCopies: data.totalCopies ?? 0,
            createdAt: now
        };


        items.push(newItem);
        await writeJSON(BOOKS, items);
        return newItem;
    }


    static async update(id, data) {
        const items = await readJSON(BOOKS);
        const idx = items.findIndex((b) => b.id === id);
        if (idx === -1) return null;


        const updated = { ...items[idx], ...data };


        // validate logical relation after merge
        const { isValid, errors } = Book.validate(updated, { partial: true });
        if (!isValid) {
            const err = new Error(errors.join(", "));
            err.status = 400;
            throw err;
        }


        items[idx] = updated;
        await writeJSON(BOOKS, items);
        return updated;
    }


    static async delete(id) {
        const items = await readJSON(BOOKS);
        const idx = items.findIndex((b) => b.id === id);
        if (idx === -1) return false;
        items.splice(idx, 1);
        await writeJSON(BOOKS, items);
        return true;
    }


    static async stats() {
        const items = await readJSON(BOOKS);
        const categories = await readJSON(CATEGORIES);
        const catNameById = new Map(categories.map(c => [c.id, c.name]));


        const totalBooks = items.length;
        const totalCopies = items.reduce((s, b) => s + (b.totalCopies || 0), 0);
        const availableCopies = items.reduce((s, b) => s + (b.availableCopies || 0), 0);


        const byCategory = Array.from(
            items.reduce((map, b) => {
                const key = b.categoryId || "unknown";
                map.set(key, (map.get(key) || 0) + 1);
                return map;
            }, new Map())
        ).map(([categoryId, count]) => ({
            categoryId,
            categoryName: catNameById.get(categoryId) || null,
            count
        }));


        return { totalBooks, totalCopies, availableCopies, byCategory };
    }

    static validate(payload, { partial = false } = {}) {
        const errors = [];
        if (!partial) {
            if (!payload.title) errors.push("title is required");
            if (!payload.authorId) errors.push("authorId is required");
            if (!payload.categoryId) errors.push("categoryId is required");
        }
        if (payload.publishedYear && (payload.publishedYear < 0 || payload.publishedYear > new Date().getFullYear())) {
            errors.push("publishedYear must be valid");
        }
        if (payload.totalCopies != null && payload.totalCopies < 0) {
            errors.push("totalCopies must be >= 0");
        }
        if (payload.availableCopies != null && payload.availableCopies < 0) {
            errors.push("availableCopies must be >= 0");
        }
        if (payload.totalCopies != null && payload.availableCopies != null &&
            payload.availableCopies > payload.totalCopies) {
            errors.push("availableCopies cannot exceed totalCopies");
        }
        return { isValid: errors.length === 0, errors };
    }

}


module.exports = Book;