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

// export {makeElement, appendElement}