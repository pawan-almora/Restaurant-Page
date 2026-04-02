import "./style.css"
import loadHome from "./pages/home"
import loadMenu from "./pages/menu"
import loadContact from "./pages/contact"
import createNav from "./components/createNav"
import createFooter from "./components/createFooter"

function clearContent() {
    document.getElementById("content").textContent = ""
}

function init() {
    createNav()
    createFooter()
    loadHome()
    document.getElementById("homeBtn").addEventListener("click", () => {
        clearContent()
        loadHome()
    })
    document.getElementById("menuBtn").addEventListener("click", () => {
        clearContent()
        loadMenu()
    })
    document.getElementById("contactBtn").addEventListener("click", () => {
        clearContent()
        loadContact()
    })

}

init();