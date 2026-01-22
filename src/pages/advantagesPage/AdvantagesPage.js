import { cardsData } from "/src/utils/constants.js";
import { createCard } from "/src/components/common/card/card.js";
import { renderLinkButton } from "/src/components/controls/linkButton/linkButton.js";

export function renderAdvantagesPage(root) {
    const section = document.createElement("section");
    section.className = "AdvantagesPage";
    section.id = "AdvantagesPage";

    const advantagesHeader = document.createElement("h1");
    advantagesHeader.className = "advantagesHeader";
    advantagesHeader.innerText = "ПОЧЕМУ ВСЁ БОЛЬШЕ ЛЮДЕЙ ";

    const advantagesHeaderSpan = document.createElement("span");
    advantagesHeaderSpan.className = "advantagesHeaderSpan";
    advantagesHeaderSpan.innerText = "ВЫБИРАЮТ СТРОИТЕЛЬСТВО С НАМИ?";

    advantagesHeader.appendChild(advantagesHeaderSpan);

    const cardsContainer = document.createElement("div");
    cardsContainer.className = "advantagesCards";

    cardsData.forEach((item) => {
        cardsContainer.appendChild(createCard(item));
    });

    const textBlock = document.createElement("p");
    textBlock.className = "advantagesText";
    textBlock.innerText = "Подготовим индивидуальный проект\nпод ваши запросы и возможности";

    const buttonWrapper = document.createElement("div");
    buttonWrapper.className = "advantagesButton";

    renderLinkButton(buttonWrapper, {
        text: "Хочу такой дом",
        href: "#",
        className: "advantagesLinkButton",
        onClick: (e) => {
            e.preventDefault();
            console.log("Кнопка нажата");
        }
    });

    const bottomWrapper = document.createElement("div");
    bottomWrapper.className = "advantagesBottom";

    bottomWrapper.appendChild(textBlock);
    bottomWrapper.appendChild(buttonWrapper);

    section.appendChild(advantagesHeader);
    section.appendChild(cardsContainer);
    section.appendChild(bottomWrapper);

    root.appendChild(section);
}
