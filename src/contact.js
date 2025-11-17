import { makeElement, appendElement } from "./tools";
import feather from 'feather-icons';

const emailIcon = feather.icons.mail.toSvg();
const phoneIcon = feather.icons.phone.toSvg();
const locationIcon = feather.icons['map-pin'].toSvg();

console.log(emailIcon);

export const contactContainer = () => {

    const para = "We are here to provide you quality food and services. ";

    const container = makeElement("div", "", "contact-container");
    const decorationOne = makeElement("div", "", "decoration-one");
    const decorationTwo = makeElement("div", "", "decoration-two");
    const left = makeElement("div", "", "contact-info");
    const right = makeElement("div", "", "contact-form");

    // creating the divs for the contact details
    const contactHeading = makeElement("div", "", "contact-heading-div");
    const contactTelephone = makeElement("div", "", "contact-telephone-div");
    const contactEmail = makeElement("div", "", "contact-email-div");
    const contactLocation = makeElement("div", "", "contact-location-div");

    // contact heading informatins
    const heading = makeElement("h1", "Contact Information", "contact-heading");
    const paragraph = makeElement("p", para, "contact-paragraph");

    // contact telephone information
    const cellNumbers = `+260975123456/260965123456`;
    const number = makeElement("p", cellNumbers, "contact-number");
    contactTelephone.innerHTML = phoneIcon;
    appendElement(contactTelephone, number);

    // contact email information
    const email = makeElement("div", "foodi@gmail.com", "class");
    contactEmail.innerHTML = emailIcon;
    appendElement(contactEmail, email);

    // contact location information
    const location = makeElement("div", "1431 Joseph street Itawa, Ndola.", "class");
    contactLocation.innerHTML = locationIcon;
    appendElement(contactLocation, location);





    // Creating the form
    const form = makeElement("form", "", "form");
    

    appendElement(contactHeading, heading, paragraph);

    appendElement(left, contactHeading, contactTelephone, contactEmail, contactLocation);

    appendElement(container, decorationOne, decorationTwo, left, right)

    return container;
}