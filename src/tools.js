// This functions creates an element, adds textContent and classList(name)
export const makeElement = (tagName, text='', name="noClassGiven") => {
    const element = document.createElement(tagName);
    element.classList.add(name);
    element.textContent = text;
    return element
}
// export const appendElement = (...args) => {
//     args.forEach((element) => {
//         appendChild(element);
//     })
// }

