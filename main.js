import { renderHeader } from "./src/components/common/header/header.js";
import { renderCostEstimatePage } from "./src/pages/costEstimatePage/CostEstimatePage.js";
import { renderAdvantagesPage } from "./src/pages/advantagesPage/AdvantagesPage.js";
import { renderCompanyHistoryPage } from "./src/pages/companyHistoryPage/companyHistoryPage.js";


const app = document.getElementById("app");

renderHeader(app);
renderCostEstimatePage(app);
renderAdvantagesPage(app);
renderCompanyHistoryPage(app);