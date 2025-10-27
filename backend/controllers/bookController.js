const asyncHandler = require("../utils/asyncHandler");
const Book = require("../models/Book");

exports.getBooks = asyncHandler(async (req, res) => {
    const books = await Book.find({});
    res.json(books);
});

exports.createBook = asyncHandler(async (req, res) => {
    const { title, author, description, price, countInStock } = req.body;
    const book = new Book({ title, author, description, price, countInStock });
    const created = await book.save();
    res.status(201).json(created);
});
