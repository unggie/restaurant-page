// Importing the necessary tools for specific functions 
import { makeElement, appendElement } from "./tools";

// This functions creates the navigation bar
export const navBar = () => {
    const nav = makeElement("div", "", "nav-bar");
    const navLogo = makeElement("div", "Foodi", "logo");
    const navBtn = makeElement("div", "", "nav-btn");
    const signup = makeElement("button", "sign up", "sign-up")
    const homeBtn = makeElement("button", "Home", "home-btn");
    const menuBtn = makeElement("button", "Menu", "menu-btn");
    const contactBtn = makeElement("button", "Contact", "contact-btn");

    appendElement(navBtn, homeBtn, menuBtn, contactBtn);
    appendElement(nav, navLogo, navBtn, signup);

    return nav;
}