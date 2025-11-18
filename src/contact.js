import { makeElement, appendElement, makeFormElement } from "./tools";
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
    form.setAttribute("action", "#")

    // creating form divs
    const credentialDiv = makeElement("div", "", "credentials-div");
    const subjectDiv = makeElement("div", "", "subject-div");
    const messageDiv = makeElement("div", "", "message-div")
    const submitDiv = makeElement("div", "", "submit-div");

    // Creating form inputs

    const fullName = makeFormElement("input", "text", "fullName", "full-name", true);
    const fullNameLabel = makeElement("label", "Full name", "full-name-label");
    fullNameLabel.setAttribute("for", "fullName");

    const userEmail = makeFormElement("input", "email", "userEmail", "user-email", true);
    const userEmailLabel = makeElement("label", "Your Email", "user-email-label");
    userEmailLabel.setAttribute("for", "userEmail");

    const subject = makeFormElement("input", "text", "subject", "subject", true);
    const subjectLabel = makeElement("label", "Your Subject", "subject-label");
    subjectLabel.setAttribute("for", "subject");

    const message = makeFormElement("textarea", "", "textArea", "text-area", true);
    message.setAttribute("placeholder", "Typing something here...");
    message.setAttribute("rows", "5");
    message.setAttribute("cols", "40");
    const messageLabel = makeElement("label", "Message", "message-label");
    messageLabel.setAttribute("for", "textArea");

    const submitBtn = makeFormElement("input", "button", "submitBtn", "submit-btn", false);
    submitBtn.setAttribute("value", "Send Message");

    // Appending the form elements to the form divs
    appendElement(credentialDiv, fullNameLabel, fullName, userEmailLabel, userEmail);
    appendElement(subjectDiv, subjectLabel, subject);
    appendElement(messageDiv, messageLabel, message);
    appendElement(submitDiv, submitBtn);

    // Appending the form divs to the form
    appendElement(form, credentialDiv, subjectDiv, messageDiv, submitDiv);

    // Appending the form divs to the container-right
    appendElement(right, form);
    
    // Appending contact information
    appendElement(contactHeading, heading, paragraph);
    appendElement(left, contactHeading, contactTelephone, contactEmail, contactLocation);



    appendElement(container, decorationOne, decorationTwo, left, right)

    return container;
}