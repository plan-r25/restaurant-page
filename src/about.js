 import "./about.css";

 import aboutImg from "./images/about.png";
const about = {
    img: aboutImg,
    name: "Laura",
    des: "We opened our doors with one simple idea: great food brings people together. Our kitchen cooks with fire, our menu follows the seasons, and our team treats every guest like family.",
    des2: "Whether it is a quiet dinner for two or a long table of friends, we hope you leave full and already planning your next visit.",
}
function createEl(tag, { className, text, ...attributes } = {}, ...children) {
  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== undefined) node.textContent = text;

  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, value)
  }
  node.append(...children.flat().filter(Boolean));
  return node;
}

function aaa(item) {
  return createEl("div", { className: "about-page" },
    createEl("article", { className: "about" },
      createEl("div", { className: "about-info" },
        createEl("h1", { className: "about-name", text: item.name }),
        createEl("p", { className: "about-des", text: item.des }),
        createEl("p", { className: "about-des", text: item.des2 })
      ),
      createEl("img", { className: "about-img", src: item.img, alt: item.name })
    ),
    createEl("footer", { className: "about-footer" },
      createEl("p", { className: "about-footer-text", text: "Plan.R 2026 Dec" })
    )
  );
}

function h() {
  return aaa(about);
}
export const loadAbout = h;
