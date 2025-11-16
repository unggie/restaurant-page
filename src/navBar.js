// Importing the necessary tools for specific functions 
import { makeElement } from "./tools";

// This functions creates the navigation bar
export const navBar = () => {
    const nav = makeElement("div", "", "nav-bar");
    const navLogo = makeElement("div", "Foodi", "logo");
    const navBtn = makeElement("div", "", "nav-btn");
    const signup = makeElement("button", "sign up", "sign-up")
    const homeBtn = makeElement("button", "HOME", "home-btn");
    const menuBtn = makeElement("button", "MENU", "menu-btn");
    const contactBtn = makeElement("button", "CONTACT", "contact-btn");

    navBtn.appendChild(homeBtn);
    navBtn.appendChild(menuBtn);
    navBtn.appendChild(contactBtn);
    nav.appendChild(navLogo);
    nav.appendChild(navBtn);
    nav.appendChild(signup);

    return nav;
}