import { renderLinkButton } from "/src/components/controls/linkButton/linkButton.js";

export function renderEstimateButton(
  root,
  {
    text = "",
    href = "#",
    className = "",
    onClick = () => {},
    target = "_self"
  } = {}
) {
  const button = renderLinkButton(root, {
    text,
    href,
    onClick,
    target,
    className: `estimateButton ${className || ''}`.trim()
  });

  const icon = document.createElement("img");
  icon.className = "estimateButtonIcon";
  icon.src = "/src/assets/images/svg/arrowLogo.svg";
  icon.alt = "estimateButtonIcon";

  button.appendChild(icon);

  return button;
}