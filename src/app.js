const express = require("express");
const cors = require("cors");
const morgan = require("morgan");


const bookRoutes = require("./routes/bookRoutes");
const authorRoutes = require("./routes/authorRoutes");
const categoryRoutes = require("./routes/categoryRoutes");


const { notFoundHandler, errorHandler } = require("./middleware/error");


const app = express();


// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));


// API Docs
app.get("/api/docs", (req, res) => {
    res.json({
        success: true,
        message: "API Documentation",
        endpoints: {
            books: {
                list: "GET /api/books?author=authorId&category=categoryId&search=term",
                stats: "GET /api/books/stats",
                get: "GET /api/books/:id",
                create: "POST /api/books",
                update: "PUT /api/books/:id",
                delete: "DELETE /api/books/:id"
            },
            authors: {
                list: "GET /api/authors",
                get: "GET /api/authors/:id",
                create: "POST /api/authors",
                update: "PUT /api/authors/:id",
                delete: "DELETE /api/authors/:id"
            },
            categories: {
                list: "GET /api/categories",
                get: "GET /api/categories/:id",
                create: "POST /api/categories",
                update: "PUT /api/categories/:id",
                delete: "DELETE /api/categories/:id"
            }
        }
    });
});


// Routes
app.use("/api/books", bookRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/categories", categoryRoutes);


// 404 & Error Handling
app.use("*", notFoundHandler);
app.use(errorHandler);


module.exports = app;