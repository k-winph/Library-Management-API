const Author = require("../models/Author");


class AuthorController {
    static async getAll(req, res, next) {
        try {
            const data = await Author.getAll();
            res.json({ success: true, count: data.length, data });
        } catch (e) { next(e); }
    }


    static async getById(req, res, next) {
        try {
            const item = await Author.getById(req.params.id);
            if (!item) return res.status(404).json({ success: false, message: "Author not found" });
            res.json({ success: true, data: item });
        } catch (e) { next(e); }
    }


    static async create(req, res, next) {
        try {
            const { isValid, errors } = Author.validate(req.body);
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });
            const created = await Author.create(req.body);
            res.status(201).json({ success: true, message: "Author created successfully", data: created });
        } catch (e) { next(e); }
    }


    static async update(req, res, next) {
        try {
            const existing = await Author.getById(req.params.id);
            if (!existing) return res.status(404).json({ success: false, message: "Author not found" });


            const { isValid, errors } = Author.validate({ ...existing, ...req.body }, { partial: true });
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });


            const updated = await Author.update(req.params.id, req.body);
            res.json({ success: true, message: "Author updated successfully", data: updated });
        } catch (e) { next(e); }
    }


    static async remove(req, res, next) {
        try {
            const ok = await Author.delete(req.params.id);
            if (!ok) return res.status(404).json({ success: false, message: "Author not found" });
            res.json({ success: true, message: "Author deleted successfully" });
        } catch (e) { next(e); }
    }
}


module.exports = AuthorController;