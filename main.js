
const startBtn = document.querySelector('.start-btn');
const addBtn = document.querySelector('.add-btn');
const body = document.querySelector('body')
const Author = document.querySelector('#author')
const Title = document.querySelector('#title')
const Description = document.querySelector('#description')
const bookInfor = document.querySelector('.book-infor')
const getBooksBtn = document.querySelector('.getbooks-btn')
const booksContainer = document.querySelector('.books-container')
let myLabrary = []
console.log(addBtn)
function Css(element, styles) {
  for (properties in styles) {
    element.style[properties] = styles[properties]
  }
}
function Books(Author, Title, description = '', Read_status = false, id = crypto.randomUUID()) {
  this.Author = Author;
  this.Title = Title;
  this.Read_status = Read_status;
  this.description = description;
  this.id = id
}

function addBooks() {
  book = new Books(Author.value, Title.value, Description.value)
  myLabrary.push(book)
  console.log(myLabrary)
}
startBtn.addEventListener('click', () => {
  Css(bookInfor, {
    display: 'block'
  })

  Css(startBtn, {
    display: 'none'
  })

})
addBtn.addEventListener('click', (e) => {
  e.preventDefault
  addBooks()
  Css(bookInfor, {
    display: 'none'
  })
  Css(startBtn, {
    marginTop: '10px',
    display: 'block'
  })
  Author.value = "",
    Title.value = "",
    Description.value = ""
})
function getBooks() {

  booksContainer.innerHTML = "";

  myLabrary.forEach((e) => {

    const booksCard = document.createElement("div");

    booksCard.className = "books-card";

    booksCard.innerHTML = `
            <h2 class="authorbody">Author: ${e.Author}</h2>

            <h3 class="titlebody">Title: ${e.Title}</h3>

            <p class="descriptionbody">
                Description: ${e.description}
            </p>

            <div class="sub-content">
                <div class="read-status">
                    <label for="read-item">Read</label>
                    <div class="input">
                        <input type="checkbox" class="read-item" ${e.Read_status ? "checked" : ""}>
                    </div>
                </div>

                <button class="remove-btn">Remove Book</button>
            </div>
        `
      ;
    const readStatus = booksCard.querySelector(".read-item");
    readStatus.addEventListener("change", () => {
      e.Read_status = readStatus.checked;
      console.log(myLabrary)
    });
    const removeBtn = booksCard.querySelector('.remove-btn');
    removeBtn.addEventListener('click',()=>{
      console.log('item removed')
      myLabrary = myLabrary.filter(book=>book.id !== e.id
      )
       booksCard.remove()
      console.log(myLabrary)
      getBooks()
     
    });

    Css(booksCard, {
      display: 'block'
    })
    booksContainer.appendChild(booksCard);

  });
}
getBooksBtn.addEventListener('click', () => {
  getBooks()
})

