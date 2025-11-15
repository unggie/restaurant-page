// Importing the necessary tools for specific functions 
import { makeElement } from "./tools";

// This functions creates the navigation bar
export const navBar = () => {
    const nav = makeElement("div", "", "nav-bar");
    const navLogo = makeElement("div", "Chateau Amour", "logo");
    const navBtn = makeElement("div", "", "nav-btn");
    const homeBtn = makeElement("button", "HOME", "home-btn");
    const menuBtn = makeElement("button", "MENU", "menu-btn");
    const contactBtn = makeElement("button", "CONTACT US", "contact-btn");

    navBtn.appendChild(homeBtn);
    navBtn.appendChild(menuBtn);
    navBtn.appendChild(contactBtn);
    nav.appendChild(navLogo);
    nav.appendChild(navBtn);

    return nav;
}