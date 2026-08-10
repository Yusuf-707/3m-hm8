// let num = 10
// const promise = new Promise((resolve, reject)=>{
//     if(num > 5) {
//         resolve("Hello World!")
//     }else {
//         reject("Error")
//     }
// })

// fetch('https://jsonplaceholder.typicode.com/comments')
// .then(response => response.json())
// .then(data =>{
//     console.log(data);
//     data.forEach(item => {
//         document.write(`<div>
//             <h2>${item.name}</h2>
//             <p>${item.body}</p>
//             <hr></hr>
//             </div`)
//     });
// })

const button = document.querySelector("#getQuote");
const loading = document.querySelector("#loading");
const quote = document.querySelector("#quote");
const author = document.querySelector("#author");
const error = document.querySelector("#error");

button.addEventListener("click", () => {
  loading.style.display = "block";
  button.disabled = true;
  quote.textContent = "";
  author.textContent = "";
  error.textContent = "";

  fetch("https://dummyjson.com/quotes/random")
    .then((response) => {
      return response.json();
    })
    .then((data) => {
    quote.textContent = `"${data.quote}"`
    author.textContent = `— ${data.author}`;})
    .catch(() => {error.textContent = "Не удалось загрузить цитату. Попробуйте позже.";})

    .finally(() => {
      loading.style.display = "none";
      button.disabled = false;
    });
});
