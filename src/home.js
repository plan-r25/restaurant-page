import "./style.css";

import heroImg from "./images/hero.png";
import introImg from "./images/intro.png";
import paniImg from "./images/pani-puri.jpg";

const cnt = document.querySelector("#content");

const HERO = {
  image: heroImg,
  title: "Laura",
  description: "Experience Art on a Plate",
};

const INTRO = {
  image: introImg,
  title: "Welcome to Laura",
  description: "Welcome to Laura, where great food meets a warm and inviting atmosphere. Enjoy delicious flavours, freshly prepared dishes, and memorable moments made to be shared. We're delighted to have you here!",
};

const SPECIAL = {
  image: paniImg,
  imageAlt: "Our daily special dishes",
  title: "Daily Special",
  items: [
    {
      name: "Jah Doh",
      description:
        "Jah Doh is one of the most loved dishes in our state, and it is well known across neighbouring states.",
      price: "₹100",
    },
    {
      name: "Doh Khleh",
      description:
        "If you travel across the states, especially around the east and north, you will come across Doh Khleh. It is as famous as Jah Doh.",
      price: "₹50",
    },
  ],
};

function h() {
 const __void = document.createElement("p");


  const info = card({
    image: heroImg,
    title: "Laura",
    des: "Experience Art on a Plate",
  });
  const info2 = card({
    image: introImg,
    title: "welcome to Laura",
    des: "Welcome to Laura, where great food meets a warm and inviting atmosphere. Enjoy delicious flavors, freshly prepared dishes, and memorable moments made to be shared. We’re delighted to have you here!",
  });
  const info4 = card({
    image: heroImg,
  })

  const info3 = card1();

  //to wrap info2 and info3
  const miniWrapper = document.createElement("div");
  miniWrapper.classList.add("miniWrapper");

  miniWrapper.append(info2, info3)

  cnt.append(info, miniWrapper, info4);
  
  return __void;
}

function card({ image, title, miniTitle, des, price1, price2}) {
  const div1 = document.createElement("div");
  div1.classList.add("home-div");

  const img = document.createElement("img");
  img.src = image;

  const h1 = document.createElement("h1");
  h1.textContent = title;
  const mh2 = document.createElement("h2");
  mh2.classList.add("mh2");
  mh2.textContent = miniTitle;

  const h2 = document.createElement("p");
  h2.textContent = des;

  const p1 = document.createElement("P");
  p1.textContent = price1;

  const p2 = document.createElement("p");
  p2.textContent = price2;

  const subDiv1 = document.createElement("div");
  subDiv1.classList.add("home-subDiv");

  subDiv1.append(h1, mh2, h2, p1, p2);

  div1.append(img, subDiv1);

  return div1;
}

function card1() {
  const div1 = document.createElement("div");
  div1.classList.add("home1-div");

  const img = document.createElement("img");
  img.src = paniImg;

  const h1 = document.createElement("h1");
  h1.textContent = "Daily Special";

  //card details
  const miniDiv = document.createElement("div");
  miniDiv.classList.add("miniDiv");
  const h2 = document.createElement("h2");
  h2.textContent = "Jah doh";

  const p = document.createElement("p");
  p.textContent = "Jah doh is one of the most loved in our state, it is well knowd across neghibouring states";

  const price = document.createElement("p");
  price.textContent = "₹100";

  miniDiv.append(h2, p, price);

  //2nd card detail
  const miniDiv2 = document.createElement("div");
  miniDiv2.classList.add("miniDiv2");

  const heading = document.createElement("h2");
  heading.textContent = "Doh Khleh";

  const p1 = document.createElement("p");
  p1.textContent = "If you are to travel across the states especially around the east and north side, you will come across this thing called doh khleh, it is as famous as Jah Doh";

  const price1 = document.createElement("p");
  price1.textContent = "₹50";

  miniDiv2.append(heading, p1, price1);

  div1.append(img, h1, miniDiv, miniDiv2);
  return div1;
}

export const loadHome = h;