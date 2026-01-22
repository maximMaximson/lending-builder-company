import { renderEstimateButton } from "/src/components/common/estimateButton/estimateButton.js";

export function renderCompanyHistoryPage(root) {
    const section = document.createElement("section");
    section.className = "CompanyHistoryPage";
    section.id = "CompanyHistoryPage";

    const companyHistoryHeader = document.createElement("h1");
    companyHistoryHeader.className = "companyHistoryHeader";

    const textBeforeSpan = document.createTextNode("ПОЧЕМУ НАМ ДОВЕРЯЮТ СТРОИТЕЛЬСТВО ");
    const span = document.createElement("span");
    span.className = "companyHistoryHeaderAccent";
    span.textContent = "СВОЕГО ДОМА";

    companyHistoryHeader.appendChild(textBeforeSpan);
    companyHistoryHeader.appendChild(span);

    const cardsContainer = document.createElement("div");
    cardsContainer.className = "cardsContainer";

    const estimateContainer = document.createElement("div");
    estimateContainer.className = "estimateContainer";

    const estimateImg = document.createElement("img");
    estimateImg.className = "estimateImg";
    estimateImg.src = "/src/assets/images/png/builder.png";
    estimateImg.alt = "builderImg";

    estimateContainer.appendChild(estimateImg);
    renderEstimateButton(estimateContainer, { text: "Рассчитать стоимость" });

    const infoContainer = document.createElement("div");
    infoContainer.className = "infoContainer";

    const infoWrapper = document.createElement("div");
    infoWrapper.className = "infoWrapper";

    const yearOnMarket = document.createElement("div");
    yearOnMarket.className = "yearOnMarket";

    const yearOnMarketHeader = document.createElement("h3");
    yearOnMarketHeader.className = "yearOnMarketHeader";
    yearOnMarketHeader.innerText = "5+";

    const yearOnMarketText = document.createElement("p");
    yearOnMarketText.className = "yearOnMarketText";
    yearOnMarketText.innerText = "Лет на рынке";

    yearOnMarket.appendChild(yearOnMarketHeader);
    yearOnMarket.appendChild(yearOnMarketText);

    const housesQuantity = document.createElement("div");
    housesQuantity.className = "housesQuantity";

    const housesQuantityHeader = document.createElement("h3");
    housesQuantityHeader.className = "housesQuantityHeader";
    housesQuantityHeader.innerText = "200+";

    const housesQuantityText = document.createElement("p");
    housesQuantityText.className = "housesQuantityText";
    housesQuantityText.innerText = "Построенных домов";

    housesQuantity.appendChild(housesQuantityHeader);
    housesQuantity.appendChild(housesQuantityText);

    infoWrapper.appendChild(yearOnMarket);
    infoWrapper.appendChild(housesQuantity);

    const completedHouses = document.createElement("div");
    completedHouses.className = "completedHouses";

    const completedHousesWrapper = document.createElement("div");
    completedHousesWrapper.className = "completedHousesWrapper";

    const completedHousesHeader = document.createElement("h3");
    completedHousesHeader.className = "completedHousesHeader";
    completedHousesHeader.innerText = "95%";

    const completedHousesText = document.createElement("p");
    completedHousesText.className = "completedHousesText";
    completedHousesText.innerText = "объектов сдаём\nраньше срока";

    completedHousesWrapper.appendChild(completedHousesHeader);
    completedHousesWrapper.appendChild(completedHousesText);
    completedHouses.appendChild(completedHousesWrapper);

    const founderWrapper = document.createElement("div");
    founderWrapper.className = "founderWrapper";

    const founderImg = document.createElement("img");
    founderImg.className = "founderImg";
    founderImg.src = "/src/assets/images/png/founder.png";
    founderImg.alt = "founderImg";

    const founderTextWrapper = document.createElement("div");
    founderTextWrapper.className = "founderTextWrapper";

    const founderTextBlock = document.createElement("div");
    founderTextBlock.className = "founderTextBlock";

    const founderInfo = document.createElement("p");
    founderInfo.className = "founderInfo";
    founderInfo.innerText =
        "Я начал строить дома ещё в 2000 году — сначала для друзей, потом по сарафану. Так появилась наша компания. С тех пор мы выросли, но не изменили главному принципу: строим так, как строили бы для себя.";

    const founderTitul = document.createElement("p");
    founderTitul.className = "founderTitul";

    const founderName = document.createElement("span");
    founderName.className = "founderName";
    founderName.innerText = "Александр Уханов,";

    founderTitul.appendChild(founderName);
    founderTitul.appendChild(document.createTextNode(" основатель компании"));

    founderTextBlock.appendChild(founderInfo);
    founderTextBlock.appendChild(founderTitul);
    founderTextWrapper.appendChild(founderTextBlock);

    founderWrapper.appendChild(founderImg);
    founderWrapper.appendChild(founderTextWrapper);

    infoContainer.appendChild(infoWrapper);
    infoContainer.appendChild(completedHouses);
    infoContainer.appendChild(founderWrapper);

    cardsContainer.appendChild(estimateContainer);
    cardsContainer.appendChild(infoContainer);

    section.appendChild(companyHistoryHeader);
    section.appendChild(cardsContainer);

    root.appendChild(section);

    function layoutForMobile() {
        cardsContainer.appendChild(infoContainer);
        cardsContainer.appendChild(estimateContainer);

        infoContainer.innerHTML = "";
        infoContainer.appendChild(founderWrapper);
        infoContainer.appendChild(completedHouses);
        infoContainer.appendChild(infoWrapper);
    }

    function layoutForDesktop() {
        infoContainer.innerHTML = "";
        infoContainer.appendChild(infoWrapper);
        infoContainer.appendChild(completedHouses);
        infoContainer.appendChild(founderWrapper);

        cardsContainer.innerHTML = "";
        cardsContainer.appendChild(estimateContainer);
        cardsContainer.appendChild(infoContainer);
    }

    function rearrange() {
        const width = window.innerWidth;
        if (width <= 1024) layoutForMobile();
        else layoutForDesktop();
    }

    window.addEventListener("load", rearrange);
    window.addEventListener("resize", rearrange);
}
