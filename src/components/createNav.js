export default function createNav(){

  const nav = document.getElementById("nav")

  const homeBtn = document.createElement("button")
  homeBtn.textContent = "Home"
  homeBtn.id = "homeBtn"

  const menuBtn = document.createElement("button")
  menuBtn.textContent = "Menu"
  menuBtn.id = "menuBtn"

  const contactBtn = document.createElement("button")
  contactBtn.textContent = "Contact"
  contactBtn.id = "contactBtn"

  nav.appendChild(homeBtn)
  nav.appendChild(menuBtn)
  nav.appendChild(contactBtn)

}
