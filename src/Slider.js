const data = [
  {
    img: "https://randomuser.me/api/portraits/men/1.jpg",
    text:"This coffee is just wow! The aroma and taste are perfect. I start every morning with it now.",
    name: "Justin Alexander",
    role: "Project Manager"
  },
  {
    img: "https://randomuser.me/api/portraits/women/2.jpg",
    text:"Honestly, I wasn’t expecting this level of quality. Smooth, rich and absolutely satisfying.",
    name: "Emma Watson",
    role: "Designer"
  },
  {
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    text:"Best coffee I’ve had in a long time. It feels premium and tastes even better.",
    name: "John Smith",
    role: "Developer"
  },
  {
    img: "https://randomuser.me/api/portraits/women/4.jpg",
    text:"I love how fresh and balanced the flavor is. Definitely worth trying at least once.",
    name: "Sophia",
    role: "Artist"
  },
  {
    img: "https://randomuser.me/api/portraits/women/5.jpg",
    text: "Perfect blend and great aroma. It gives me the energy boost I need every day.",
    name: "Olivia",
    role: "Writer"
  },
  {
    img: "https://randomuser.me/api/portraits/men/6.jpg",
    text: "Amazing taste and smooth texture. This has become my favorite coffee brand!",
    name: "Daniel",
    role: "Engineer"
  }
];

let index = 0;

// elements
const mainImg = document.getElementById("mainImg");
const text = document.getElementById("text");
const name = document.getElementById("name");
const role = document.getElementById("role");

const smallImgs = [
  document.getElementById("img1"),
  document.getElementById("img2"),
  document.getElementById("img3"),
  document.getElementById("img4"),
  document.getElementById("img5"),
  document.getElementById("img6")
];

const dotsContainer = document.getElementById("dots");

// create dots
data.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => showSlide(i));
  dotsContainer.appendChild(dot);
});

// show slide
function showSlide(i) {
  index = i;

  // main content
  mainImg.src = data[i].img;
  text.innerText = data[i].text;
  name.innerText = data[i].name;
  role.innerText = data[i].role;

  // side images rotate
  for (let j = 0; j < smallImgs.length; j++) {
    let newIndex = (i + j + 1) % data.length;
    smallImgs[j].src = data[newIndex].img;
  }

  // dots active
  document.querySelectorAll(".dots span").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === i);
  });
}

// buttons
document.getElementById("next").onclick = () => {
  index = (index + 1) % data.length;
  showSlide(index);
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + data.length) % data.length;
  showSlide(index);
};

// first load
showSlide(index);