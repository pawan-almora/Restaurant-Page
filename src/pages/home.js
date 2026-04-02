export default function loadHome(){

  const content = document.getElementById("content")

  const title = document.createElement("h1")
  title.textContent = "3D Restaurant Experience"

  const card = document.createElement("div")
  card.classList.add("card")

  const img = document.createElement("img")
  img.src = "https://picsum.photos/400/300?food"

  const text = document.createElement("p")
  text.textContent = "Enjoy premium dining with modern experience."

  card.appendChild(img)
  card.appendChild(text)

  content.appendChild(title)
  content.appendChild(card)

}