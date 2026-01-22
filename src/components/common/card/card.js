export function createCard(card) {
  const cardEl = document.createElement("div");
  cardEl.className = "card";

  const cardInner = document.createElement("div");
  cardInner.className = "cardInner";

  const cardFront = document.createElement("div");
  cardFront.className = "cardFront";
  cardFront.style.backgroundImage = `url(${card.front})`;

  const cardBack = document.createElement("div");
  cardBack.className = "cardBack";
  cardBack.style.backgroundImage = `url(${card.back})`;

  const titleWrapperFront = document.createElement("div");
  titleWrapperFront.className = "cardTitleWrapper";

  const titleFront = document.createElement("h2");
  titleFront.className = "cardTitle";
  titleFront.textContent = card.title;

  const img = document.createElement("img");
  img.className = "arrow";
  img.src = "/src/assets/images/svg/yellowArrow.svg";
  img.alt = "arrowLogo";

  titleWrapperFront.appendChild(titleFront);
  titleWrapperFront.appendChild(img);

  cardFront.appendChild(titleWrapperFront);


  const cardBackContent = document.createElement("div");
  cardBackContent.className = "cardBackContent";

  const titleWrapperBack = document.createElement("div");
  titleWrapperBack.className = "cardTitleWrapper";

  const titleBack = document.createElement("h2");
  titleBack.className = "cardTitle";
  titleBack.textContent = card.title;

  titleWrapperBack.appendChild(titleBack);

  const textBack = document.createElement("p");
  textBack.className = "cardText";
  textBack.textContent = card.text;

  cardBackContent.appendChild(titleWrapperBack);
  cardBackContent.appendChild(textBack);

  cardBack.appendChild(cardBackContent);

  cardInner.appendChild(cardFront);
  cardInner.appendChild(cardBack);
  cardEl.appendChild(cardInner);

  return cardEl;
}
