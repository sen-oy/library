// dom elements
const bookShelf = document.querySelector("#book-shelf");
const bookFormDialog = document.querySelector("#book-form-dialog");
const showDialogButton = document.querySelector('#show-book-form-dialog');

// form dom elements
const formBookTitle = document.querySelector("#book-title");
const formBookAuthor = document.querySelector("#book-author");
const formBookPageCount = document.querySelector("#book-page-count");
const formBookReadStatus = document.querySelector("#book-read-status");
const formCancel = document.querySelector('#form-cancel');
const submitForm = document.querySelector('#submit-form');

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
    let booleanReadStatus = (readStatus == 'true') ? true : false;
    let currentBook = new Book(title, author, numberOfPages, booleanReadStatus, idNumber);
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

    bookTitle.textContent = `${book.title}`;
    bookAuthor.textContent = `Author: ${book.author}`;
    bookPageCount.textContent = `Page Count: ${book.numberOfPages}`;
    bookReadStatus.textContent = `Has Been Read: ${book.readStatus ? "Yes" : "No"}`;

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

    function getBookIndex () {
        // desired id
		let desiredId = bookCard.getAttribute("data-id");
		  
		// callback function
		const isCorrectBook = (n) => {
			if (n.id === desiredId) {
				return true;
			} else {
			  return false;
			}
		}
		  
		// find index
		let currentIndex = myLibrary.findIndex(isCorrectBook);
        return currentIndex;
    }

    toggleReadStatusButton.addEventListener('click', () => {
        let currentIndex = getBookIndex();
        myLibrary[currentIndex].toggleReadStatus();
        displayLibrary();
    })

    deleteBookButton.addEventListener('click', () => {
		let currentIndex = getBookIndex();
		// splice from the array
		myLibrary.splice(currentIndex, 1)
        displayLibrary();
    })
    return bookCard;
}

function displayLibrary () {
    bookShelf.textContent = '';
    for (let book of myLibrary) {
        let currentBook = createBookCard(book);
        bookShelf.append(currentBook);
    }
}

// dom manipulation functions
showDialogButton.addEventListener('click', () => {
    bookFormDialog.classList.add('custom-dialog');
    bookFormDialog.showModal();
})

formCancel.addEventListener('click', () => {
    bookFormDialog.classList.remove('custom-dialog');
    bookFormDialog.close();
})

submitForm.addEventListener('click', (e) => {
    e.preventDefault();
    addBookToLibrary(
        formBookTitle.value,
        formBookAuthor.value,
        formBookPageCount.value,
        formBookReadStatus.value
    );
    displayLibrary();
    bookFormDialog.classList.remove('custom-dialog');
    bookFormDialog.close();
})