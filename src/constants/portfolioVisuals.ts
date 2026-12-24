export interface PortfolioVisual {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export type PortfolioDevice = "browser" | "tablet" | "phone" | "plain";

export const portfolioVisuals = {
  "orryana-compound": {
    src: "/images/portfolio/orryana-compound.jpg",
    width: 1600,
    height: 1265,
    alt: "Orryana compound interest calculator with six sliders, result tiles and a growth chart",
  },
  "orryana-hero": {
    src: "/images/portfolio/orryana-hero.jpg",
    width: 1600,
    height: 940,
    alt: "Orryana homepage hero with the logo, a portrait and floating cards for the calculators and broker comparison",
  },
  "orryana-broker": {
    src: "/images/portfolio/orryana-broker.jpg",
    width: 1440,
    height: 1290,
    alt: "Orryana broker comparison in Figma with filter pills and a table of six brokers",
  },
  "orryana-compound-mobile": {
    src: "/images/portfolio/orryana-compound-mobile.jpg",
    width: 640,
    height: 1313,
    alt: "Orryana compound interest calculator on mobile with stacked sliders",
  },
  "zca-home": {
    src: "/images/portfolio/zca-home.jpg",
    width: 1100,
    height: 1420,
    alt: "Zero Carbon Analytics homepage with latest content and six colour-coded topics",
  },
  "zca-article-data": {
    src: "/images/portfolio/zca-article-data.jpg",
    width: 1200,
    height: 1534,
    alt: "Section of the El Niño briefing with two world maps of regional weather impacts and a colour legend",
  },
  "zca-tablet": {
    src: "/images/portfolio/zca-tablet.jpg",
    width: 900,
    height: 1199,
    alt: "Food, Nature & Land topic page at tablet width",
  },
  "zca-article-mobile": {
    src: "/images/portfolio/zca-article-mobile.jpg",
    width: 600,
    height: 1299,
    alt: "Briefing on El Niño on mobile",
  },
  "zca-glossary-mobile": {
    src: "/images/portfolio/zca-glossary-mobile.jpg",
    width: 600,
    height: 1300,
    alt: "Climate Change Glossary on mobile",
  },
  "zca-topic-netzero": {
    src: "/images/portfolio/zca-topic-netzero.jpg",
    width: 800,
    height: 484,
    alt: "Net Zero topic page with a green banner",
  },
  "zca-topic-energy": {
    src: "/images/portfolio/zca-topic-energy.jpg",
    width: 800,
    height: 484,
    alt: "Energy & Transport topic page with a lavender banner",
  },
  "zca-topic-science": {
    src: "/images/portfolio/zca-topic-science.jpg",
    width: 800,
    height: 484,
    alt: "Climate Science & Impact topic page with an orange banner",
  },
  "zca-topic-food": {
    src: "/images/portfolio/zca-topic-food.jpg",
    width: 800,
    height: 484,
    alt: "Food, Nature & Land topic page with a light green banner",
  },
  "zca-topic-justice": {
    src: "/images/portfolio/zca-topic-justice.jpg",
    width: 800,
    height: 484,
    alt: "Climate Justice topic page with a pink banner",
  },
  "zca-topic-economics": {
    src: "/images/portfolio/zca-topic-economics.jpg",
    width: 800,
    height: 484,
    alt: "Economics & Finance topic page with a blue banner",
  },
  "zca-banner-science": {
    src: "/images/portfolio/zca-banner-science.jpg",
    width: 800,
    height: 116,
    alt: "Climate Science & Impact banner in orange",
  },
  "zca-banner-finance": {
    src: "/images/portfolio/zca-banner-economics.jpg",
    width: 800,
    height: 116,
    alt: "Economics & Finance banner in blue",
  },
  "zca-banner-food": {
    src: "/images/portfolio/zca-banner-food.jpg",
    width: 800,
    height: 116,
    alt: "Food, Nature & Land banner in light green",
  },
  "zca-banner-justice": {
    src: "/images/portfolio/zca-banner-justice.jpg",
    width: 800,
    height: 116,
    alt: "Climate Justice banner in pink",
  },
  "steelwatch-charts": {
    src: "/images/portfolio/steelwatch-charts.jpg",
    width: 1600,
    height: 1203,
    alt: "Steelmaker Transformation Tracker with category filters and four comparison charts",
  },
  "steelwatch-home": {
    src: "/images/portfolio/steelwatch-home.jpg",
    width: 1400,
    height: 744,
    alt: "SteelWatch homepage with a featured article",
  },
  "steelwatch-company": {
    src: "/images/portfolio/steelwatch-company.jpg",
    width: 1200,
    height: 900,
    alt: "SteelWatch company profile with a report cover in a hexagon frame",
  },
  "steelwatch-press": {
    src: "/images/portfolio/steelwatch-press.jpg",
    width: 1200,
    height: 335,
    alt: "SteelWatch press release with navigation, tags and headline",
  },
  "steelwatch-calculator": {
    src: "/images/portfolio/steelwatch-calculator.jpg",
    width: 1400,
    height: 929,
    alt: "Blast furnace emissions calculator with Germany selected, scenario controls and a chart",
  },
  "steelwatch-reports-en": {
    src: "/images/portfolio/steelwatch-reports-en.jpg",
    width: 1200,
    height: 529,
    alt: "Featured report in the English archive",
  },
  "steelwatch-reports-ja": {
    src: "/images/portfolio/steelwatch-reports-ja.jpg",
    width: 1200,
    height: 529,
    alt: "Featured report in the Japanese archive",
  },
  "steelwatch-reports-ko": {
    src: "/images/portfolio/steelwatch-reports-ko.jpg",
    width: 1200,
    height: 529,
    alt: "Featured report in the Korean archive",
  },
  "core-income-explorer": {
    src: "/images/portfolio/core-income-explorer.jpg",
    width: 1600,
    height: 912,
    alt: "CORE Data Explorer with country filters and a stacked bar chart of income groups",
  },
  "core-article": {
    src: "/images/portfolio/core-article.jpg",
    width: 900,
    height: 1199,
    alt: "CORE publication page at tablet width",
  },
  "core-explorer-mobile": {
    src: "/images/portfolio/core-explorer-mobile.jpg",
    width: 600,
    height: 1205,
    alt: "CORE Data Explorer on mobile with stacked bars for 17 countries",
  },
  "skyscanner-card": {
    src: "/images/portfolio/skyscanner-card.jpg",
    width: 1152,
    height: 785,
    alt: "iPhone mockup of the Skyscanner app with the price-bar month view",
  },
  "skyscanner-weeks": {
    src: "/images/projects/skyscanner-best-time-to-book/weeks.jpg",
    width: 1340,
    height: 1320,
    alt: "Best Time To Book for Berlin to Bangkok by weeks ahead: booking in the week of departure is the most expensive, in red, and 16 weeks ahead is the cheapest, in green",
  },
  "skyscanner-months": {
    src: "/images/projects/skyscanner-best-time-to-book/months.jpg",
    width: 1340,
    height: 1320,
    alt: "Best Time To Book for Berlin to Bangkok by month: July and December are the most expensive, in red, and May and June are the cheapest, in green",
  },
  "skyscanner-destination-card": {
    src: "/images/projects/skyscanner-best-time-to-book/destination-card.jpg",
    width: 1200,
    height: 524,
    alt: "Destination card with a photo of Barcelona, the city name and the German call to action to search for cheap flights to Barcelona",
  },
  "hydrogen-mobile": {
    src: "/images/portfolio/hydrogen-mobile.jpg",
    width: 393,
    height: 852,
    alt: "Mobile design of the Hydrogen Science Coalition tracker page",
  },
  "core-research-mobile": {
    src: "/images/portfolio/core-research-mobile.jpg",
    width: 600,
    height: 1205,
    alt: "CORE research overview with filters on mobile",
  },
  "interesting-calculator": {
    src: "/images/portfolio/interesting-calculator.jpg",
    width: 1600,
    height: 1113,
    alt: "Interest-ing compound interest calculator with a scenario tooltip in the chart",
  },
  "interesting-scenarios": {
    src: "/images/portfolio/interesting-scenarios.jpg",
    width: 1600,
    height: 1589,
    alt: "Interest-ing with a saved scenario compared in the chart",
  },
  "interesting-mobile": {
    src: "/images/portfolio/interesting-mobile.jpg",
    width: 640,
    height: 1386,
    alt: "Interest-ing savings goal calculator on mobile",
  },
  "interesting-comparison": {
    src: "/images/portfolio/interesting-comparison.jpg",
    width: 1408,
    height: 962,
    alt: "Interest-ing chart comparing the current plan with a saved scenario",
  },
  "interesting-goal-inputs": {
    src: "/images/portfolio/interesting-goal-inputs.jpg",
    width: 724,
    height: 1025,
    alt: "Savings goal inputs: target amount, start capital, duration and interest rate",
  },
  "interesting-goal-rate": {
    src: "/images/portfolio/interesting-goal-rate.jpg",
    width: 724,
    height: 1025,
    alt: "Required monthly rate of 207 euros with three savings tips",
  },
  "interesting-goal-chart": {
    src: "/images/portfolio/interesting-goal-chart.jpg",
    width: 724,
    height: 1010,
    alt: "Savings goal chart with deposits and interest for year 8",
  },
  "gasoutlook-dropdown": {
    src: "/images/portfolio/gasoutlook-dropdown.jpg",
    width: 1400,
    height: 863,
    alt: "Gas Outlook article on desktop with the language dropdown open",
  },
  "gasoutlook-circles": {
    src: "/images/portfolio/gasoutlook-circles.jpg",
    width: 1400,
    height: 639,
    alt: "Gas Outlook long read with five round language buttons and a tooltip in Japanese",
  },
  "gasoutlook-terminals": {
    src: "/images/portfolio/gasoutlook-terminals.jpg",
    width: 1400,
    height: 788,
    alt: "Map of LNG terminals and their routes from the U.S. through Mexico to Asia",
  },
  "gasoutlook-whales": {
    src: "/images/portfolio/gasoutlook-whales.jpg",
    width: 1400,
    height: 787,
    alt: "Infographic of marine species threatened by shipping in the Gulf of California",
  },
  "gasoutlook-supply": {
    src: "/images/portfolio/gasoutlook-supply.jpg",
    width: 1400,
    height: 787,
    alt: "Area chart of Mexico’s gas production and imports",
  },
  "gasoutlook-shipping": {
    src: "/images/portfolio/gasoutlook-shipping.jpg",
    width: 1400,
    height: 788,
    alt: "Map of shipping in the Gulf of California’s Blue Corridor",
  },
  "steelwatch-logos": {
    src: "/images/case-studies/steelwatch/logo-versions.jpg",
    width: 2000,
    height: 960,
    alt: "Seven versions of the SteelWatch logo, from line drawings to riveted steel beams",
  },
  "hydrogen-trackers": {
    src: "/images/projects/hydrogen-science-coalition/cover.jpg",
    width: 2400,
    height: 1500,
    alt: "Hydrogen Science Coalition tracker with search, filters and a data table",
  },
  "gasoutlook-switcher-mobile": {
    src: "/images/case-studies/gasoutlook/mobile-de.jpg",
    width: 680,
    height: 1434,
    alt: "Open language dropdown with native language names on a German article on mobile",
  },
  "hydrogen-tracker": {
    src: "/images/portfolio/hydrogen-tracker.jpg",
    width: 2400,
    height: 1110,
    alt: "Hydrogen production tracker on desktop with search, column headers and four rows of projects",
  },
  "hydrogen-step-default": {
    src: "/images/portfolio/hydrogen-step-default.jpg",
    width: 1036,
    height: 1296,
    alt: "Default tracker table with the Products, Capacity and End Use columns",
  },
  "hydrogen-step-columns": {
    src: "/images/portfolio/hydrogen-step-columns.jpg",
    width: 1104,
    height: 1380,
    alt: "Tracker without the Capacity column and with an Add Capacity button above the table",
  },
  "hydrogen-step-search": {
    src: "/images/portfolio/hydrogen-step-search.jpg",
    width: 1104,
    height: 1380,
    alt: "Tracker filtered to projects in Canada after typing Canada in the search field",
  },
  "hydrogen-tab-bar": {
    src: "/images/portfolio/hydrogen-tab-bar.jpg",
    width: 1420,
    height: 102,
    alt: "Two tabs: Hydrogen Production Projects and Hydrogen End Uses",
  },
  "hydrogen-columns": {
    src: "/images/portfolio/hydrogen-columns.jpg",
    width: 1408,
    height: 810,
    alt: "Tracker table with sort arrows, column filters and colour-coded products and priority ratings",
  },
  "hydrogen-entries": {
    src: "/images/portfolio/hydrogen-entries.jpg",
    width: 1420,
    height: 104,
    alt: "Buttons to show 10 fewer, 10 more or all 85 entries",
  },
  "hydrogen-table-mobile": {
    src: "/images/portfolio/hydrogen-table-mobile.jpg",
    width: 780,
    height: 1220,
    alt: "Hydrogen tracker on mobile with search and a table that scrolls sideways",
  },
  "orryana-broker-table": {
    src: "/images/portfolio/orryana-broker-table.jpg",
    width: 918,
    height: 744,
    alt: "Broker comparison table in Figma with ratings and costs for four brokers",
  },
  "gasoutlook-state-default": {
    src: "/images/portfolio/gasoutlook-state-default.jpg",
    width: 370,
    height: 88,
    alt: "Five round language buttons: AR, EN, JP, PT and RU",
  },
  "gasoutlook-state-hover": {
    src: "/images/portfolio/gasoutlook-state-hover.jpg",
    width: 440,
    height: 150,
    alt: "PT button in red with the tooltip Português (Brasil)",
  },
  "gasoutlook-state-selected": {
    src: "/images/portfolio/gasoutlook-state-selected.jpg",
    width: 456,
    height: 98,
    alt: "EN button filled black",
  },
  "gasoutlook-state-dropdown": {
    src: "/images/portfolio/gasoutlook-state-dropdown.jpg",
    width: 590,
    height: 712,
    alt: "Open language dropdown with native names, Arabic aligned right and Deutsch selected",
  },
  "zca-tablet-top": {
    src: "/images/portfolio/zca-tablet-top.jpg",
    width: 900,
    height: 900,
    alt: "Food, Nature & Land topic page at tablet width",
  },
  "core-explorer": {
    src: "/images/portfolio/core-explorer.jpg",
    width: 2400,
    height: 1006,
    alt: "CORE Data Explorer with filters on the left and a stacked bar chart of 17 countries",
  },
  "skyscanner-post-island": {
    src: "/images/portfolio/skyscanner-post-island.jpg",
    width: 720,
    height: 720,
    alt: "Skyscanner post with an aerial photo of the heart-shaped island Tavarua above a blue text panel",
  },
  "skyscanner-post-berlin": {
    src: "/images/portfolio/skyscanner-post-berlin.jpg",
    width: 720,
    height: 720,
    alt: "Skyscanner post with the Bode Museum in Berlin above a blue text panel",
  },
  "skyscanner-post-holiday": {
    src: "/images/portfolio/skyscanner-post-holiday.jpg",
    width: 720,
    height: 720,
    alt: "Skyscanner post with two people running into the sea above a blue text panel",
  },
  "skyscanner-display-ad": {
    src: "/images/portfolio/skyscanner-display-ad.jpg",
    width: 300,
    height: 250,
    alt: "Skyscanner display ad for October trips to Spain with a green search button",
  },
  "skyscanner-rail-station-search": {
    src: "/images/portfolio/skyscanner-rail-station-search.jpg",
    width: 897,
    height: 1239,
    alt: "Skyscanner app station search listing four entries for Berlin’s main station, each marked with a question mark",
  },
  "skyscanner-rail-results": {
    src: "/images/portfolio/skyscanner-rail-results.jpg",
    width: 891,
    height: 1239,
    alt: "Skyscanner app train results with the number of changes underlined in green and the fare name in red",
  },
  "goeuro-rail-results": {
    src: "/images/portfolio/goeuro-rail-results.jpg",
    width: 888,
    height: 1239,
    alt: "GoEuro train results with the expandable 2 Changes button circled in red",
  },
  "skyscanner-hotel-rooms": {
    src: "/images/portfolio/skyscanner-hotel-rooms.jpg",
    width: 894,
    height: 1257,
    alt: "Skyscanner app hotel prices for a room, a double room, a family room and a shared room, with the room names marked",
  },
} as const satisfies Record<string, PortfolioVisual>;

export type PortfolioVisualKey = keyof typeof portfolioVisuals;

export type PortfolioCaptionSide = "below" | "below-end" | "left";

export interface PortfolioStageItem {
  readonly visual: PortfolioVisualKey;
  readonly device: PortfolioDevice;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly caption?: string;
  readonly captionSide?: PortfolioCaptionSide;
  readonly showDomain?: boolean;
}

export interface PortfolioStage {
  readonly width: number;
  readonly height: number;
  readonly items: readonly PortfolioStageItem[];
}
