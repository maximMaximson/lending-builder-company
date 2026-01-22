export function renderLogo(root) {
    const logo = document.createElement("p");
    logo.className = "logo";

    const era = document.createElement("span");
    era.className = "era";
    era.textContent = "ЭРА";

    const domText = document.createTextNode("\u00A0ДОМ");

    logo.appendChild(era);
    logo.appendChild(domText);

    root.appendChild(logo);
}