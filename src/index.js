import "./style.css";
import { navBar } from "./navBar";


let navigation = navBar();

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
document.body.appendChild(navigation);