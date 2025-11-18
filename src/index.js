import "./style.css";
import { navBar } from "./navBar.js";
import { menu } from "./menuPage.js";
// import { contactContainer } from "./contact.js";
// import { home } from "./homePage.js"


let navigation = navBar();
let menuPage = menu();
// let contact = contactContainer();
// let homePage = home();

document.body.appendChild(navigation);
document.body.appendChild(menuPage);
// document.body.appendChild(contact)
// document.body.appendChild(homePage);

const navStyle = (navBar, position) => {
    const buttonSection = navBar.childNodes[1];
    buttonSection.childNodes[position].style.background = "#ff8800";
    buttonSection.childNodes[position].style.borderRadius = "20px";
    buttonSection.childNodes[position].style.color = "#fafafa";
}

navStyle(navigation, 0);


navigation.addEventListener('click', (event) => {
    console.log(event.target.tagName, event.target.classList);
    switch(event.target.classList.value) {
        case "home-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            break;
        case "menu-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            break;
        case "contact-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            break;
        default:
            console.log("Unknown command");
            break;
    }
});


