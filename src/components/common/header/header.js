import { renderLogo } from "/src/components/common/logo/logo.js";
import { renderContact } from "/src/components/common/contact/contact.js";

export function renderHeader(root) {
    const header = document.createElement("header");
    header.className = "header";

    const headerWrapper = document.createElement("div");
    headerWrapper.className = "headerWrapper";

    renderLogo(headerWrapper);

    const nav = document.createElement("nav");
    nav.className = "navbar";
    nav.innerHTML = `
        <a href="#">Расчет стоимости</a>
        <a href="#">Что мы строим?</a>
        <a href="#">Каталог</a>
        <a href="#">Отзывы</a>
        <a href="#">Контакты</a>
    `;
    headerWrapper.appendChild(nav);

    renderContact(headerWrapper);

    header.appendChild(headerWrapper);

    root.appendChild(header);
}
