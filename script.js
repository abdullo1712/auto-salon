const name = document.querySelector(".name");
const speed = document.querySelector(".speed");
const price = document.querySelector(".price");
const image = document.querySelector(".image");
const color = document.querySelector(".color");
const form = document.querySelector(".form");
const cards = document.querySelector(".cards");

let cars = JSON.parse(localStorage.getItem("cars")) || [];

const writeData = (data) => {
  cards.innerHTML = "";
  data.forEach((item) => {
    cards.innerHTML += `<div class="card">
            <img title="${item.name}" src="${item.img}" alt="">
            <div>
                <h3>${item.name}</h3>
                <span title="Delete" onclick="dalete(${item.id})">🗑️</span>
            </div>
            <p>Speed: ${item.speed}</p>
            <p>Price: ${item.price}</p>
              <div>
            <p >Color: <div style=" width: 60px; height: 15px; border-radius: 0%; background-color:${item.color};"></div></p>
             </div>
        </div>`;
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const obj = {
    id: cars.length + 1,
    img: image.value,
    name: name.value,
    speed: +speed.value + " km/s",
    price: +price.value + "$",
    color: color.value,
  };
  cars.push(obj);
  writeData(cars);
  name.value = "";
  speed.value = "";
  price.value = "";
  image.value = "";
  color.value = "";
  localStorage.setItem("cars", JSON.stringify(cars));
});

writeData(cars);

const dalete = (id) => {
  const filter = cars.filter((item) => {
    return item.id != id;
  });
  cars = filter;
  writeData(cars);
  localStorage.setItem("cars", JSON.stringify(cars));
};
