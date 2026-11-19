// dom elements
const bookShelf = document.querySelector("#book-shelf");
const bookFormDialog = document.querySelector("#book-form-dialog");

// form dom elements
const formBookTitle = document.querySelector("#book-title");
const formBookAuthor = document.querySelector("#book-author");
const formBookPageCount = document.querySelector("#book-page-count");
const formBookReadStatus = document.querySelector("#book-read-status");

const myLibrary = [];

function Book(title, author, numberOfPages, readStatus, id) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor.");
    }

    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
    this.id = id;
    this.readStatus = readStatus;
    this.toggleReadStatus = function () {
        this.readStatus = (this.readStatus === true) ? false : true;
    }
}

function addBookToLibrary(title, author, numberOfPages, readStatus) {
    let idNumber = crypto.randomUUID();
    let currentBook = new Book(title, author, numberOfPages, readStatus, idNumber);
    myLibrary.push(currentBook);
}

function createBookCard(book) {
    let bookCard = document.createElement("article");
    let bookInfo = document.createElement("section");
    let bookOptions = document.createElement("section");

    let bookTitle = document.createElement("h3");
    let bookAuthor = document.createElement("p");
    let bookPageCount = document.createElement("p");
    let bookReadStatus = document.createElement("p");

    bookTitle.textContent(`Title: ${book.title}`);
    bookAuthor.textContent(`Author: ${book.author}`);
    bookPageCount.textContent(`Page Count: ${book.numberOfPages}`);
    bookReadStatus.textContent(`Has Been Read: ${book.readStatus}`);

    bookInfo.classList.add("book-info");
    bookInfo.append(bookTitle, bookAuthor, bookPageCount, bookReadStatus);

    let deleteBookButton = document.createElement("button");
    let toggleReadStatusButton = document.createElement("button");

    deleteBookButton.textContent = "Delete Book";
    toggleReadStatusButton.textContent = "Toggle Read Status";

    bookOptions.classList.add("book-options");
    bookOptions.append(deleteBookButton, toggleReadStatusButton);
    
    bookCard.setAttribute("data-id", book.id);
    bookCard.append(bookInfo, bookOptions);
    return bookCard;
}

function displayLibrary () {
    for (let book of myLibrary) {
        let currentBook = createBookCard(book);
        // append to the div or element where the books will be appearing => document.append(currentBook)
    }
}

