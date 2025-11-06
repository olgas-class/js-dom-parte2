const form = document.querySelector("form");
// Tutti i campi del form
const titleInput = document.getElementById("title");
const nameInput = document.getElementById("name");
const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const logoInput = document.getElementById("logo");

// Card elems
const card = document.querySelector(".card");
const cardHeader = document.querySelector(".card-header");
const cardBody = document.querySelector(".card-body");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = titleInput.value;
  const name = nameInput.value;
  const company = companyInput.value;
  const role = roleInput.value;
  const email = emailInput.value;
  const phone = phoneInput.value;
  const logo = logoInput.value;

  cardHeader.innerHTML = company;
  cardBody.innerHTML = `
   <div class="d-flex justfy-content-between">
      <div>
        <h2>${title} ${name}</h2>
        <p class="role">${role}</p>
        <p class="tel">${phone}</p>
        <p class="email">${email}</p>
      </div>
      <img class="img-fluid" src="${logo}" alt="" />
    </div>
  `;
  card.classList.remove("d-none");
});

form.addEventListener("reset", function () {
  console.log("reset");
  card.classList.add("d-none");
  cardHeader.innerHTML = "";
  cardBody.innerHTML = "";
});
