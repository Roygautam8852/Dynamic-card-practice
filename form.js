let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector("main");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // create card
  let card = document.createElement("div");
  card.classList.add("card");

  // profile div
  let profile = document.createElement("div");
  profile.classList.add("profile");

  // image
  let img = document.createElement("img");
  img.setAttribute("src", inputs[0].value);

  // name
  let h3 = document.createElement("h3");
  h3.textContent = inputs[1].value;

  // role
  let h5 = document.createElement("h5");
  h5.textContent = inputs[2].value;

  // description
  let p = document.createElement("p");
  p.textContent = inputs[3].value;

  // append
  profile.appendChild(img);
  card.appendChild(profile);
  card.appendChild(h3);
  card.appendChild(h5);
  card.appendChild(p);
  main.appendChild(card);

  // clear inputs
  inputs.forEach(function (inp) {
    if (inp.type !== "submit") {
      inp.value = "";
    }
  });
});
