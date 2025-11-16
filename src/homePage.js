import img from "./images/pizza.png"
import { makeElement, appendElement } from "./tools";

let article = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti sint soluta maiores, dicta velit, repellendus error rerum quod accusamus optio illo incidunt fugiat dolores id eum voluptas nobis. Earum, voluptas."

export const home = () => {
    const container = makeElement("div", "", "container");
    const left = makeElement("div", "", "article-div");
    const right = makeElement("div", "", "visual-div");
    const imgDiv = makeElement("div", "", "img-div");
    const circle1 = makeElement("div", "", "circle1");
    const circle2 = makeElement("div", "", "circle2");
    const image = makeElement("img", "", "image");
    image.src = `${img}`;

    appendElement(imgDiv, circle1, circle2, image);
    appendElement(right, imgDiv);
    appendElement(container, left, right);

    return container;
}