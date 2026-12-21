import "./iStyle.css";

import headerImg from "./images/intro.png";

import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";


const header = document.querySelector("header");
const content = document.querySelector("#content");
const buttons = document.querySelectorAll("button");

content.appendChild(loadHome());

buttons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    // mark the clicked nav button as the current page
    buttons.forEach(b => {
      b.classList.remove("active");
      b.removeAttribute("aria-current");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-current", "page");

    if (e.target.textContent === "Home") {
      content.replaceChildren();
      content.appendChild(loadHome());
    } else if (e.target.textContent === "Menu") {
      content.replaceChildren();
      content.appendChild(loadMenu());
    } else {
      content.replaceChildren();
      content.appendChild(loadAbout());
    }
  })
})

const img = document.createElement("img");
img.src = headerImg;
header.appendChild(img);
