import { makeElement, appendElement } from "./tools";

export const contactContainer = () => {

    const para = "We are here to provide you 24/7 quality food and services. ";

    const container = makeElement("div", "", "contact-container");
    const decorationOne = makeElement("div", "", "decoration-one");
    const decorationTwo = makeElement("div", "", "decoration-two");
    const left = makeElement("div", "", "contact-info");
    const right = makeElement("div", "", "contact-form");

    const contactHeading = makeElement("div", "", "contact-heading-div");
    const contactTelephone = makeElement("div", "", "contact-telephone-div");
    const contactEmail = makeElement("div", "", "contact-email-div");
    const contactLocation = makeElement("div", "", "contact-location-div");

    const heading = makeElement("h1", "Contact Information", "contact-heading");
    const paragraph = makeElement("p", para, "contact-paragraph");


    appendElement(contactHeading, heading, paragraph);

    appendElement(left, contactHeading, contactTelephone, contactEmail, contactLocation);

    appendElement(container, decorationOne, decorationTwo, left, right)

    return container;
}