const books = []
const url = "https://library.softly.uz/api/app/books?size=20&page=1&order=DESC"
const headerWrapper = document.querySelector(".header_wrapper")


const bookCard = document.querySelector(".book_collection")

fetch(url)
    .then(res => res.json())
    .then(data => {
        let b = data.items
        b.forEach(book => {
            books.push({
                id: book.id,
                name: book.name,
                author: book.author.name,
                image: book.image
            })
        })
    renderBooks(books)
    })
    .catch(error => {
        console.log(error)
    })

bookCard.addEventListener("click", (e) => {
    const bookEl = e.target.closest(".book")
    console.log(bookEl)
        if(bookEl){
            const id = Number(bookEl.dataset.id)
            console.log(id)
            localStorage.setItem("bookId", id)
            window.location.href = "book_desc.html"
    }
})
    
function renderBooks(books) {
    bookCard.innerHTML = ""
    books.forEach(book => {
        bookCard.innerHTML += `
            <div class="book" data-id = ${book.id}>
                <img src="${book.image}" alt="Bu Yerda Kitob Rasmi Mavjud!">
                <h3>${book.name}</h3>
                <p>${book.author}</p>
                <p>🛒 Sotuvda Mavjud</p>
                <div class="main_btns">
                    <button class="btn_xarid">Xarid</button>
                    <button class="btn_savat">Savatga Qo'shish</button>
                </div>
            </div>
        `;
    });
}

