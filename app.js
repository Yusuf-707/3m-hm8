let btn = document.getElementById("click");
let quote = document.getElementById("quote");
let author = document.getElementById("author");

const callback = () => {
  const api = fetch("https://dummyjson.com/quotes")
    .then((resolve) => {
        if(!resolve.ok) {
            throw new Error(`«Не удалось загрузить цитату. Попробуйте позже» Error${resolve.status}`)
        }
      return resolve.json();
    })
    .then((resolve) => {
      let apiQuote = resolve.quotes[Math.floor(Math.random() * resolve.quotes.length)];
      author.textContent = `"${apiQuote.author}"`;
      quote.textContent = `"${apiQuote.quote}"`;
    })
    .catch((reject) =>{
        quote.textContent = reject.message.replace("Error", "")
    })
    .finally(() => {
        btn.style.display = "block"; 
    })
};

btn.addEventListener("click", () => {
  btn.style.display = "none";
  author.textContent = "";
  quote.textContent = "Загрузка...";
  callback();
});
