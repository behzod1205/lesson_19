const description = document.querySelector(".description")
const books = []
const url = "https://library.softly.uz/api/app/books?size=20&page=1&order=DESC"

const id = Number(localStorage.getItem("bookId"))
console.log(id)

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
        console.log(books)
    renderBooksDesc(books, id)
})





function renderBooksDesc(books, id){
    description.innerHTML = ""
    
    const book = books.find(b => b.id === id)

    description.innerHTML = `
        <div class="img_desc">
            <img src="${book.image}" alt="Bu Yerda Kitobning Rasmi Mavjud!">
        </div>
        <div>
            <h3>
                ${book.name}
            </h3>
            <div class="forms">
            <form class="b_desc">
                <p>ID     > > > > > > > > > > > > > > > > > > > > > >      ${book.id} </p>
                <p>Author     > > > > > > > > > > > > > > > > > > > >      ${book.author}</p>
                <p>Narxi     > > > > > > > > > > > > > > > > > >      25 000 UZS</p>
                <p>Sotuvda     > > > > > > > > > > > > > > > > > > > > > >      Bor</p>
                <p>Bu kitob sizning bilimlaringizni oshirish, dunyoqarashingizni kengaytirish va hayotga yangi qarash olib kelishga yordam beradi.</p>
            </form>

            <form class="form_wrapper">
                <h3>Miqdorni Kirirting</h3>
                 <div class="buttons">
                    <button type="button" id="btnMinus" class="btn1">-</button>
                    <div class="counter">
                        <input id="value" type="number" value="0" min="0">
                    </div>
                    <button type="button" id="btnPlus" class="btn3">+</button>
                </div>
                <div class="button_3">
                    <button class="btns">🛒 Savatchaga Qo'shish</button>
                    <button class="btns">💵 Xozir Xarid Qilish</button>
                    <button class="btns">🖤 Sevimlilarga Qo'shish</button>
                </div>
            </form>
        </div>
        </div>
        <div>
            
        </div>
        `
        

        const buttonPlus = document.getElementById("btnPlus")
        const buttonMinus = document.getElementById("btnMinus")
        const value = document.getElementById("value")

        buttonPlus.addEventListener("click", (e) => {
            e.preventDefault()
            let currentValue = parseInt(value.value) || 0
            value.value = currentValue + 1
        })

        buttonMinus.addEventListener("click", (e) => {
            e.preventDefault()
            let currentValue = parseInt(value.value) || 0
            if (currentValue > 0){
                value.value = currentValue - 1;
            }
        })
}