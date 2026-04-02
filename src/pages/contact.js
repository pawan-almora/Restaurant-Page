export default function loadContact(){

  const content = document.getElementById("content")

  const title = document.createElement("h1")
  title.textContent = "Contact Us"

  const card = document.createElement("div")
  card.classList.add("card")

  card.innerHTML = `
    <p>📍 New York Street</p>
    <p>📞 9876543210</p>
    <p>✉ info@restaurant.com</p>
  `

  content.appendChild(title)
  content.appendChild(card)

}