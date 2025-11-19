import "./style.css";
import { navBar } from "./navBar.js";
import { menu } from "./menuPage.js";
import { contactContainer } from "./contact.js";
import { home } from "./homePage.js"

let navigation = navBar();
let menuPage = menu();
let contact = contactContainer();
let homePage = home();

document.body.appendChild(navigation);
document.body.appendChild(homePage);

// This function changes the color of the active navigation button;
const activeBtn = (navBar, position, unchangeOne, unchangeTwo) => {
    const buttonSection = navBar.childNodes[1];
    buttonSection.childNodes[position].style.background = "#ff8800";
    buttonSection.childNodes[position].style.borderRadius = "20px";
    buttonSection.childNodes[position].style.color = "#fafafa";

    buttonSection.childNodes[unchangeOne].style.background = "none";
    buttonSection.childNodes[unchangeOne].style.borderRadius = "20px";
    buttonSection.childNodes[unchangeOne].style.color = "#2b2b2b";

    buttonSection.childNodes[unchangeTwo].style.background = "none";
    buttonSection.childNodes[unchangeTwo].style.borderRadius = "20px";
    buttonSection.childNodes[unchangeTwo].style.color = "#2b2b2b";
}

activeBtn(navigation, 0, 1, 2);


navigation.addEventListener('click', (event) => {
    console.log(event.target.tagName, event.target.classList);
    switch(event.target.classList.value) {
        case "home-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            document.body.replaceChildren();
            document.body.appendChild(navigation);
            activeBtn(navigation, 0, 1, 2);
            document.body.appendChild(homePage);
            break;
        case "menu-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            document.body.replaceChildren();
            document.body.appendChild(navigation);
            activeBtn(navigation, 1, 0, 2);
            document.body.appendChild(menuPage);
            break;
        case "contact-btn":
            console.log(`You have clicked the ${event.target.textContent} button`);
            document.body.replaceChildren();
            document.body.appendChild(navigation);
            activeBtn(navigation, 2, 0, 1);
            document.body.appendChild(contact);
            break;
        default:
            console.log("Unknown command");
            break;
    }
});


