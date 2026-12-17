import "./menuStyle.css";

const starters = {
  items: [
    {
      img: "",
      dish: "bir",
      des: "description",
      price: "₹60",
    },
    {
      img: "",
      dish: "momo",
      des: "description",
      price: "₹70",
    },
  ],
}

const second = {
  items: [
    {
      img: "",
      dish: "chop",
      des: "description",
      price: "₹60",
    },
    {
      img: "",
      dish: "title",
      des: "description",
      price: '₹39',
    },
  ],
}

const mianDish = {
  items: [
    {
      img: "",
      dish: "title",
      des: "description",
      price: "₹30",
    },
    {
      img: "",
      dish: "title",
      des: "description",
      price: "₹40",
    },
  ],
}

const desserts = {
  items: [
    {
      img: "",
      dish: "title",
      des: "description",
      price: "₹50",
    },
    {
      img: "",
      dish: "title",
      des: "description",
      price: '₹50',
    },
  ],
}

function createEl(tag, { className, text, ...attributes } = {}, ...children) {
  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== undefined) node.textContent = text;

  for (const[name, value] of Object.entries(attributes)) {
    node.setAttribute(name, value);
  }
  node.append(...children.flat().filter(Boolean));
  return node;
}

function createMenu(item) {
  return createEl("div", {className: "card" },
    createEl("img", { className: "menu-img", src: item.img }),
    createEl("div", { className: "menu-info" },
      createEl("h1", { className: "dish-name", text: item.dish }),
      createEl("p", { className: "dish-des", text: item.des }),
      createEl("p", { className: "dish-price", text: item.price }),
    ),
  );
}

function h() {
  return createEl("div", {className: "card1&2" },
      ...starters.items.map(item => createMenu(item)),
      ...desserts.items.map(item => createMenu(item))
  );
}

export const loadMenu = h;