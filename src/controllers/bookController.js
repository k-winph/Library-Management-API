const Book = require("../models/Book");


class BookController {
    static async getAll(req, res, next) {
        try {
            const { author: authorId, category: categoryId, search } = req.query;
            const data = await Book.getAll({ authorId, categoryId, search });
            res.json({ success: true, count: data.length, data });
        } catch (e) { next(e); }
    }


    static async getById(req, res, next) {
        try {
            const item = await Book.getById(req.params.id);
            if (!item) return res.status(404).json({ success: false, message: "Book not found" });
            res.json({ success: true, data: item });
        } catch (e) { next(e); }
    }


    static async create(req, res, next) {
        try {
            const { isValid, errors } = Book.validate(req.body);
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });
            const created = await Book.create(req.body);
            res.status(201).json({ success: true, message: "Book created successfully", data: created });
        } catch (e) { next(e); }
    }


    static async update(req, res, next) {
        try {
            const existing = await Book.getById(req.params.id);
            if (!existing) return res.status(404).json({ success: false, message: "Book not found" });


            const merged = { ...existing, ...req.body };
            const { isValid, errors } = Book.validate(merged, { partial: true });
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });


            const updated = await Book.update(req.params.id, req.body);
            res.json({ success: true, message: "Book updated successfully", data: updated });
        } catch (e) { next(e); }
    }


    static async remove(req, res, next) {
        try {
            const ok = await Book.delete(req.params.id);
            if (!ok) return res.status(404).json({ success: false, message: "Book not found" });
            res.json({ success: true, message: "Book deleted successfully" });
        } catch (e) { next(e); }
    }


    static async stats(req, res, next) {
        try {
            const data = await Book.stats();
            res.json({ success: true, data });
        } catch (e) { next(e); }
    }
}


module.exports = BookController;