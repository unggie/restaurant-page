import { makeElement, appendElement, makeCard } from "./tools";
import feather from 'feather-icons';

// icons
const bookMarkIcon = feather.icons.bookmark.toSvg();

// import images
import burger from "./images/classicBurger.jpg";
import pizza from "./images/pizza.jpg";
import grilledChicken from "./images/grilledChicken.jpg";
import salad from "./images/salad.jpg";
import spaghetti from "./images/spaghetti.jpg";
import honeyChicken from "./images/honeyGlazedChicken.jpg";

export const menu = () => {
    // creating menu container
    const menuContainer = makeElement("div", "", "menu-container");

    // create decorations
    const decorationOne = makeElement("div", "", "menu-decoration-one");
    const decorationTwo = makeElement("div", "", "menu-decoration-two");
    
    // create menu container top and bottom
    const menuContainerTop = makeElement("div", "", "menu-top");
    const menuContainerBottom = makeElement("div", "", "menu-bottom");

    // Add content to the menu container top
    let heading = "why choose us?";
    const mctHeading = makeElement("h1", heading, "menu-heading");
    appendElement(menuContainerTop, mctHeading);

    // create cards
    const card1 = makeCard(burger, "Top pick", "Classic Burger", bookMarkIcon);
    const card2 = makeCard(pizza, "Fun meal", "Pizza", bookMarkIcon); 
    const card3 = makeCard(grilledChicken, "Spicy hot", "Grilled Chicken", bookMarkIcon); 
    const card4 = makeCard(salad, "Veg", "Ceaser Salad", bookMarkIcon); 
    const card5 = makeCard(spaghetti, "Best Seller", "Spaghetti", bookMarkIcon); 
    const card6 = makeCard(honeyChicken, "Sweet & spicy", "Honey Chicken", bookMarkIcon); 
    
    appendElement(menuContainerBottom, card1, card2, card3, card4, card5, card6);

    // Append menu top and bottom to menu containe
    appendElement(menuContainer, decorationOne, decorationTwo, menuContainerTop, menuContainerBottom);
    return menuContainer;
}