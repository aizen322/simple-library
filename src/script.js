const library = [];

const addBookButton = document.getElementById('addBookButton');
const closeModalButton = document.getElementById('closeModalButton');
const modalForm = document.getElementById('modalForm');
const form = document.getElementById('bookForm');
const table = document.getElementById('bookTable');
const bookContainer = document.getElementById('bookContainer');
const updateBookButton = document.getElementById('updateBookButton');
const deleteBookButton = document.getElementById('deleteBookButton');

function Book(id,title,author,pages,read = false){
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}
/////////initialize library/////////
let newBook = new Book("1","The Hobbit","J.R.R. Tolkien",123);
library.push(newBook);
///////////////////////

Book.prototype.toggleRead = function(){
    this.read = !this.read;
    return this.read;
}

Book.prototype.displayBooks = function(){
    const bookCard = document.createElement('div');
    bookCard.className = 'bg-white rounded-2xl w-fit h-fit p-6 border-s-gray-500 border-l-5';
    bookCard.id = this.id;

    bookCard.innerHTML = `
            <h1 class="text-2xl font-bold text-neutral-800">${this.title}</h1>
            <h1 class="text-lg">Author : ${this.author}</h1>
            <h1>Pages : ${this.pages}</h1>
            <h1 class="status-text">Status : ${this.read ? 'Reading' : 'Finished'}</h1>
            <div class="flex gap-2 mt-4">
                <button class="update-btn bg-gray-500 hover:bg-gray-700 text-white font-medium px-4 py-2 rounded-md cursor-pointer" data-book-id="${this.id}">Update</button>
                <button class="delete-btn bg-gray-500 hover:bg-gray-700 text-white font-medium px-4 py-2 rounded-md cursor-pointer" data-book-id="${this.id}">Delete</button>
            </div> 
    `;

    return bookCard;
}


function addBookToLibrary(title,author,pages){
    let bookID = crypto.randomUUID();
    let newBook = new Book(bookID,title,author,pages);
    library.push(newBook);
    const bookCard = newBook.displayBooks();
    bookContainer.appendChild(bookCard);

    modalForm.classList.toggle('hidden');
}
////////LISTENERS////////
closeModalButton.addEventListener("click", () => {
    modalForm.classList.toggle('hidden');
});
addBookButton.addEventListener("click", () =>{
    modalForm.classList.remove('hidden');
    modalForm.classList.add('active');
    form.reset();
});
form.addEventListener("submit", (event) =>{
    const formData = new FormData(form);
    addBookToLibrary(formData.get("title"),formData.get("author"),formData.get("pages"));
    event.preventDefault(); 
});
bookContainer.addEventListener("click", (event) => {
    if(event.target.classList.contains('update-btn')){
        const bookID = event.target.dataset.bookId;
        const book = library.find(book => book.id === bookID);
        book.toggleRead();
        const statusText = event.target.parentElement.parentElement.querySelector('.status-text');
        if(book.read){
            statusText.textContent = 'Status : Reading';
        }else{
            statusText.textContent = 'Status : Finished';
        }
    }
    if(event.target.classList.contains('delete-btn')){
        const bookID = event.target.dataset.bookId;
        const book = library.find(book => book.id === bookID);
        library.splice(library.indexOf(book), 1);
        event.target.parentElement.parentElement.remove();
    }
});

