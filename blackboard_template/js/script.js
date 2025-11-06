/**
 * Al submit del form
 * - leggere i valori degli input: frase e n
 * - scrivere in lavagna la frase n volte
 *
 */
const fraseInput = document.getElementById("frase");
const numInput = document.getElementById("num");
const formElem = document.querySelector("form");
const blackboardElem = document.querySelector(".blackboard");
console.log(fraseInput, numInput, formElem, blackboardElem);

formElem.addEventListener("submit", function (event) {
  event.preventDefault();
  const frase = fraseInput.value.trim();
  const numero = parseInt(numInput.value.trim());
  if (frase !== "" && !isNaN(numero)) {
    let result = "";
    for (let i = 0; i < numero; i++) {
      result = result + `<p>${frase}</p>`; //--->stringa
    }
    blackboardElem.innerHTML = result;
  } else {
    alert("Sbagliato");
  }
});
