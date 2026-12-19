import "./menuStyle.css";


import paniPuri from "./images/pani-puri.jpg";
import pannerTika from "./images/panner-t.jpg";

import masalaDosa from "./images/masala-d.jpg";
import puri from "./images/puri.jpg"; //chole bhaturi

import butterChicken from "./images/butter-c.jpg";
import biryani from "./images/bir.jpg";
import roganJosh from "./images/rogan-josh.jpg";
import dalMakhani from "./images/dalMakhani.jpg";

import gulabJamun from "./images/gulab-jamun.jpg";
import rasmalai from "./images/rasmalai.jpg";


const starters = {
  title: "Starters",
  items: [
    { img: paniPuri, dish: "Pani Puri", des: "Crispy hollow puris filled with spiced mashed potatoes and chickpeas, served with chilled mint-cilantro and tangy tamarind water.", price: "₹80" },
    { img: pannerTika, dish: "Panner Tika", des: "Cubes of fresh cottage cheese marinated in spiced yogurt, char-grilled in a tandoor with bell peppers and onions.", price: "₹240" },
  ],
}

const second = {
  title: "Second",
  items: [
    { img: masalaDosa, dish: "Masala Dosa", des: "A thin, crispy fermented rice and lentil crepe stuffed with lightly spiced potato mash, served with sambar and coconut chutney.", price: "₹160" },
    { img: puri, dish: "Chule Bhaturi (Puri)", des: "Fluffy, golden deep-fried bread paired with a hearty, tangy, and aromatic chickpea curry.", price: "₹190" },
  ],
}

const main = {
  title: "Main Dish",
  items: [
    { img: butterChicken, dish: "Butter Chicken", des: "Tender tandoor-roasted chicken simmered in a velvety, mildly spiced tomato, butter, and cream gravy.", price: "₹320" },
    { img: biryani, dish: "Biryani", des: "Fragrant basmati rice slow-cooked with saffron, caramelized onions, fresh herbs, and spiced meat or vegetables, served with raita.", price: "₹290" },
    { img: roganJosh, dish: "Rogan Josh", des: "A rich Kashmiri-style lamb curry slow-braised in a deep red gravy infused with fennel, ginger, and aromatic whole spices.", price: "₹360" },
    { img: dalMakhani, dish: "Dal Makhani", des: "Whole black lentils and kidney beans slow-cooked overnight with butter, cream, and mild spices for a smoky, creamy finish.", price: "₹250" },
  ],
}


const desserts = {
  title: "Desserts",
  items: [
    { img: gulabJamun, dish: "Gulab Jamun", des: "Soft, golden-brown milk dumplings deep-fried and soaked in a warm rosewater and cardamom sugar syrup.", price: "₹100" },
    { img: rasmalai, dish: "Rasmalai", des: "Delicate, spongy cottage cheese patties steeped in chilled, saffron-infused sweet milk and topped with crushed pistachios and almonds.", price: "₹130" },
  ],
}

function createEl(tag, { className, text, ...attributes } = {}, ...childeren) {
  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== undefined) node.textContent = text;

  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, value)
  }

  node.append(...childeren.flat().filter(Boolean));
  return node;
}

function createMenu(item) {
  return createEl("article", { className: "menu-card" }, 
    createEl("div", { className: "menu-info"},
      createEl("div", { className: "dish-head" },
      createEl("h3", { className: "dish-name", text: item.dish }),
      createEl("span", { className: "dish-leader", "aria-hidden": "true" }),
      createEl("p", { className: "dish-price", text: item.price }),
      ),
      createEl("p", { className: "dish-des", text: item.des }),
    ),
    createEl("img", { className: "dish-img", src: item.img, alt: item.dish }),
  );
}

function createSection(category) {
  return createEl("section", { className: "menu-section" },
    createEl("h1", { className: "section-title", text: category.title }),
    createEl("div", { className: "cards" },
      category.items.map(createMenu),
    ),
  );
}

function menuPage() {
  return createEl("div", {className: "menu" },
    [starters, second, main, desserts].map(createSection)
  );
}

export const loadMenu = menuPage;

// Menu (class) is the whole menu page

// Menu section (class) is the parent of section title and cards

// Section title is for category title

// Cards (class) 