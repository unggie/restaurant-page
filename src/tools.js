// This functions creates an element, adds textContent and classList(name)
export const makeElement = (tagName, text='', name="noClassGiven") => {
    const element = document.createElement(tagName);
    element.classList.add(name);
    element.textContent = text;
    return element
}

// Appends items from the agrs array to the first parameter(element)
export const appendElement = (element, ...args) => {
    args.forEach((item) => {
        element.appendChild(item);
    })
}
// This function create form element e.g. inputs
export const makeFormElement = (tagName, type, id, name="noClassGivne", required=false) => {
    const element = document.createElement(tagName);
    element.setAttribute("type", type);
    element.setAttribute("id", id);
    element.classList.add(name);
    if (required) {
        element.setAttribute("required", '');
    }
    return element;
}
// This function creates card for the menu page
export const makeCard = (backgroundImage, tip, name, icon) => {
     // create food item card
    const cardBody = makeElement("div", "", "card-body");
    const cardBodyTop = makeElement("div", "", "cardBodyTop");
    const cardBodyBottom = makeElement("div", "", "cardBodyBottom");

    cardBody.style.backgroundImage = `url(${backgroundImage})`;
    cardBody.style.backgroundSize = "cover";

    // Create divs fot the card element
    const cardBodyTopDiv = makeElement("div", "", "card-top-div");
    appendElement(cardBodyTop, cardBodyTopDiv);

    let lorem = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut aut voluptates tempora reprehenderit earum expedita sapiente.";

    const detail = makeElement("h1", tip, "card-detail");
    const boommark = makeElement("div", "", "boommark");
    boommark.innerHTML = icon;

    appendElement(cardBodyTopDiv, detail, boommark);

    const cardBodyBottomHeadingDiv = makeElement("h1", name, "card-heading");
    const cardBodyBottomParaDiv = makeElement("p", lorem, "card-description");
    const cardBodyBottomButtonDiv =  makeElement("button", "Add to cart", "card-button-div");

    appendElement(cardBodyBottom, cardBodyBottomHeadingDiv, cardBodyBottomParaDiv, cardBodyBottomButtonDiv);

    // Create content to add to card divs
    appendElement(cardBody, cardBodyTop, cardBodyBottom);
    return cardBody;
}