// al click sul invia leggere il nome dall'input e stampare il saluto all'utente

const form = document.querySelector("form");
const input = document.getElementById("username");
const resultElem = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // dire al form di non fare nulla
  const username = input.value.trim();
  if (username !== "") {
    resultElem.innerHTML = `Ciao ${username}`;
  } else {
    alert("Inserisci un nome");
  }
});
