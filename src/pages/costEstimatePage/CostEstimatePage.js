import { renderEstimateButton } from "/src/components/common/estimateButton/estimateButton.js";

export function renderCostEstimatePage(root) {
  const section = document.createElement("section");
  section.className = "CostEstimatePage";
  section.id = "CostEstimatePage";

  const contentWrapper = document.createElement("div");
  contentWrapper.className = "costEstimateContent";

  const mainInfo = document.createElement("div");
  mainInfo.className = "mainInfo";

  const estimateHeader = document.createElement("h1");
  estimateHeader.className = "estimateHeader";

  const textBefore = document.createTextNode(
    "ДОМ ВАШЕЙ МЕЧТЫ УЖЕ ЧЕРЕЗ 45 ДНЕЙ — "
  );

  const mortgageSpan = document.createElement("span");
  mortgageSpan.className = "estimateHeaderAccent";
  mortgageSpan.textContent = "ИПОТЕКА ОТ 27 728 ₽/МЕС";

  estimateHeader.appendChild(textBefore);
  estimateHeader.appendChild(mortgageSpan);

  const shortInfo = document.createElement("p");
  shortInfo.className = "shortInfo";
  shortInfo.innerText = "Проектируем и строим дома, в которых хочется жить: с гарантией, в срок, по вашему бюджету. Русские бригады, качественные материалы, честные сметы";

  mainInfo.appendChild(estimateHeader);
  mainInfo.appendChild(shortInfo);

  const estimateWrapper = document.createElement("div");
  estimateWrapper.className = "estimateWrapper";

  renderEstimateButton(estimateWrapper, {
    className: "estimateBtn",
    text: "Рассчитать стоимость",
  });

  const estimateTextWrapper = document.createElement("div");
  estimateTextWrapper.className = "estimateTextWrapper";

  const estimateIcon = document.createElement("img");
  estimateIcon.className = "estimateTextIcon";
  estimateIcon.src = "/src/assets/images/svg/clockLogo.svg";
  estimateIcon.alt = "clockLogo";

  const estimateText = document.createElement("p");
  estimateText.className = "estimateText";
  estimateText.innerText = "Узнайте стоимость строительства дома — за 1 минуту";

  estimateTextWrapper.appendChild(estimateIcon);
  estimateTextWrapper.appendChild(estimateText);

  estimateWrapper.appendChild(estimateTextWrapper);

  contentWrapper.appendChild(mainInfo);
  contentWrapper.appendChild(estimateWrapper);

  section.appendChild(contentWrapper);
  root.appendChild(section);
}
