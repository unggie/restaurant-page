import { makeElement, appendElement } from "./tools";
import feather from 'feather-icons';

// icons
const bookMarkIcon = feather.icons.bookmark.toSvg();

// import images
import burger from "./images/classicBurger.jpg";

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

    // create food item card
    const cardBody = makeElement("div", "", "card-body");
    const cardBodyTop = makeElement("div", "", "cardBodyTop");
    const cardBodyBottom = makeElement("div", "", "cardBodyBottom");
    // const cardImg = makeElement("img", "", "card-image");
    // cardImg.src = burger;

    // Create divs fot the card element
    const cardBodyTopDiv = makeElement("div", "", "card-top-div");
    const cardBodyBottomHeadingDiv = makeElement("div", "", "card-heading");
    const cardBodyBottomParaDiv = makeElement("div", "", "card-description");
    const cardBodyBottomButtonDiv =  makeElement("div", "", "card-button-div");

    // Create content to add to card divs
    

    appendElement(cardBody, cardBodyTop, cardBodyBottom);

    appendElement(menuContainerBottom, cardBody);

    // Append menu top and bottom to menu container
    appendElement(menuContainer, decorationOne, decorationTwo, menuContainerTop, menuContainerBottom);
    return menuContainer;
}