import img from "./images/pizza.png"
import { makeElement, appendElement } from "./tools";

let article = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti sint soluta maiores, dicta velit, repellendus error rerum quod accusamus optio illo incidunt fugiat dolores id eum voluptas nobis. Earum, voluptas.";
let workingHours = "MON-SAT: 7AM - 9PM & SUN: 8AM - 7PM"; 

export const home = () => {
    const container = makeElement("div", "", "container");
    const left = makeElement("div", "", "article-div");
    const right = makeElement("div", "", "visual-div");
    const imgDiv = makeElement("div", "", "img-div");
    const circle1 = makeElement("div", "", "circle1");
    const circle2 = makeElement("div", "", "circle2");
    const image = makeElement("img", "", "image");
    
    const headingOne = makeElement("h1", "Tasty Food", "heading-one");
    const subHeading = makeElement("h1", "Collections", "sub-heading");
    const paragraph = makeElement("p", article, "paragraph");
    const time = makeElement("p", workingHours, "time");
    
    const buttonDiv = makeElement("div", "", "button-div");
    const buttonOne = makeElement("button", "make order", "button-one")
    const buttonTwo = makeElement("button", "Delivery", "button-two")
    
    image.src = `${img}`;
    
    appendElement(imgDiv, image);
    appendElement(buttonDiv, buttonOne, buttonTwo)
    appendElement(left, headingOne, subHeading, paragraph, time, buttonDiv);
    appendElement(right, imgDiv);
    appendElement(container, left, right, circle1, circle2);

    return container;
}