const Category = require("../models/Category");


class CategoryController {
    static async getAll(req, res, next) {
        try {
            const data = await Category.getAll();
            res.json({ success: true, count: data.length, data });
        } catch (e) { next(e); }
    }


    static async getById(req, res, next) {
        try {
            const item = await Category.getById(req.params.id);
            if (!item) return res.status(404).json({ success: false, message: "Category not found" });
            res.json({ success: true, data: item });
        } catch (e) { next(e); }
    }


    static async create(req, res, next) {
        try {
            const { isValid, errors } = Category.validate(req.body);
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });
            const created = await Category.create(req.body);
            res.status(201).json({ success: true, message: "Category created successfully", data: created });
        } catch (e) { next(e); }
    }


    static async update(req, res, next) {
        try {
            const existing = await Category.getById(req.params.id);
            if (!existing) return res.status(404).json({ success: false, message: "Category not found" });


            const { isValid, errors } = Category.validate({ ...existing, ...req.body }, { partial: true });
            if (!isValid) return res.status(400).json({ success: false, message: "Validation failed", errors });


            const updated = await Category.update(req.params.id, req.body);
            res.json({ success: true, message: "Category updated successfully", data: updated });
        } catch (e) { next(e); }
    }


    static async remove(req, res, next) {
        try {
            const ok = await Category.delete(req.params.id);
            if (!ok) return res.status(404).json({ success: false, message: "Category not found" });
            res.json({ success: true, message: "Category deleted successfully" });
        } catch (e) { next(e); }
    }
}


module.exports = CategoryController;