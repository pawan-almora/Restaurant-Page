export default function loadMenu(){

  const content = document.getElementById("content")

  const title = document.createElement("h1")
  title.textContent = "Menu"

  const grid = document.createElement("div")
  grid.classList.add("grid")

  const foods = [
    {name:"Pizza", img:"https://picsum.photos/300/200?pizza"},
    {name:"Burger", img:"https://picsum.photos/300/200?burger"},
    {name:"Pasta", img:"https://picsum.photos/300/200?pasta"},
    {name:"Dessert", img:"https://picsum.photos/300/200?dessert"}
  ]

  foods.forEach(food => {

    const card = document.createElement("div")
    card.classList.add("card")

    const img = document.createElement("img")
    img.src = food.img

    const text = document.createElement("h3")
    text.textContent = food.name

    card.appendChild(img)
    card.appendChild(text)

    grid.appendChild(card)

  })

  content.appendChild(title)
  content.appendChild(grid)

}