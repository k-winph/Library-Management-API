const express = require("express");
const BookController = require("../controllers/bookController");
const router = express.Router();


router.get("/", BookController.getAll); // GET /api/books
router.get("/stats", BookController.stats); // GET /api/books/stats
router.get("/:id", BookController.getById); // GET /api/books/:id
router.post("/", BookController.create); // POST /api/books
router.put("/:id", BookController.update); // PUT /api/books/:id
router.delete("/:id", BookController.remove); // DELETE /api/books/:id


module.exports = router;