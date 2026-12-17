// Anunțurile de test, folosite de Home și de Favorite (docs/specs/home.md, docs/specs/favorite.md).
// Încă nu există server, deci lista stă în cod și nu se schimbă niciodată.
// Stă aici, nu într-un ecran, pentru că două ecrane au nevoie de aceleași anunțuri.

// Pozele sunt în public/images/. BASE_URL e adresa la care e publicată aplicația
// ("/" local, de exemplu "/VeriHome/" pe GitHub Pages); cu el, pozele se găsesc în ambele locuri.
const image = function (file) {
  return import.meta.env.BASE_URL + "images/" + file
}

const listings = [
  {
    id: 1,
    title: "Casă cu grădină, 4 camere",
    type: "Casă",
    price: 185000,
    city: "Cluj-Napoca",
    image: image("house-1.svg"),
  },
  {
    id: 2,
    title: "Apartament 2 camere, Mănăștur",
    type: "Apartament",
    price: 98000,
    city: "Cluj-Napoca",
    image: image("house-2.svg"),
  },
  {
    id: 3,
    title: "Garaj subteran lângă centru",
    type: "Garaj",
    price: 15000,
    city: "Iași",
    image: image("house-3.svg"),
  },
  {
    id: 4,
    title: "Apartament 3 camere, Copou",
    type: "Apartament",
    price: 117000,
    city: "Iași",
    image: image("house-4.svg"),
  },
  {
    id: 5,
    title: "Casă nouă cu terasă",
    type: "Casă",
    price: 210000,
    city: "Timișoara",
    image: image("house-5.svg"),
  },
  {
    id: 6,
    title: "Garaj în curte închisă",
    type: "Garaj",
    price: 9500,
    city: "Timișoara",
    image: image("house-6.svg"),
  },
]

export default listings
