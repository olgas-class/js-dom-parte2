// Stampare in pagina i numeri da 1 a 10

// const targetElem = document.querySelector("ul");
// console.log(targetElem);

// for (let i = 1; i <= 10; i++) {
//   targetElem.innerHTML += i + " ";
// }
/**
 * 1 iterazione
 * nell'innerHTML scrivo 1
 *
 * 2 iterazione
 * leggo il valore dell innerHTML
 * Lo concateno con 2 (1 2)
 * Riscrivo innerHTML in pagina
 *
 */

// let result = "";
// for (let i = 1; i <= 10; i++) {
//   result += `<li>ciao ${i}</li>`;
// }
// targetElem.innerHTML = result;
//
// console.log(result);
//
// const targetElem = document.querySelector("ul");
//
// const students = ["Stiven", "Ilaria", "David", "Wissem"];
//
// for (let i = 0; i < students.length; i++) {
//   const curStudent = students[i];
//   const listItem = document.createElement("li");
//   listItem.innerText = curStudent;
//   listItem.classList.add("my-class");
//   listItem.addEventListener("click", function () {
//     alert(`Ciao ${curStudent}`);
//   });
//   targetElem.append(listItem);
// }
//
// let listItems = "";
// for (let i = 0; i < students.length; i++) {
//   const curStudent = students[i];
//   listItems += `<li class="my-class">${curStudent}</li>`;
// }
// targetElem.innerHTML = listItems;

// Creare un tag come elemento del DOM
// const sectionElem = document.querySelector("section");
// const titleElem = document.createElement("h2"); // object
// titleElem.innerHTML = "Ciao sono titolo";
// sectionElem.append(titleElem);
//
// console.log(titleElem);

const listItems = document.querySelectorAll(".students li"); // array
console.log(listItems);

// Aggiungere ad ognuno di li un eventListener
for (let i = 0; i < listItems.length; i++) {
  const curElem = listItems[i]; // DOM object
  const name = curElem.innerText;
  curElem.addEventListener("click", function () {
    alert("Ciao " + name);
  });
}
