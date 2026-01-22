import { renderLinkButton } from "/src/components/controls/linkButton/linkButton.js";
export function renderContact(root) {
    const contact = document.createElement("div");
    contact.className = "contact";

    const info = document.createElement("div");
    info.className = "info";

    const logo = document.createElement("img");
    logo.className = "phoneLogo";
    logo.src = "/src/assets/images/svg/phoneLogo.svg";
    logo.alt = "phoneLogo";

    const telephone = document.createElement("div");
    telephone.className = "telephone";
    telephone.textContent = "+7 (4852) 59-55-25";

    info.appendChild(logo);
    info.appendChild(telephone);

    contact.appendChild(info);

    renderLinkButton(contact, {
        text: "Оставить заявку",
        className: "contactButton",

        onClick: (e) => {
            e.preventDefault();
            console.log("Кнопка нажата");
        }
    });

    root.appendChild(contact);
}