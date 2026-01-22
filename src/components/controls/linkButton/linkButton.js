export function renderLinkButton(root, {
    text = "",
    href = "#",
    className = "",
    onClick = () => {},
    target = "_self"
}) {
    const button = document.createElement("a");
    button.className = `linkButton ${className}`.trim();
    button.textContent = text;
    button.href = href;
    button.target = target;
    button.addEventListener("click", onClick);


    root.appendChild(button);

    return button;
}