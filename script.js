const tomatoItems = [
  {
    id: "beef",
    name: "牛番茄",
    tomatoImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/0%E7%89%9B.png",
    labelImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/%E7%89%9B%E6%96%87%E5%AD%97.png",
    url: "https://agri.kcg.gov.tw/localfood/LocalFoodCropDetail.aspx?appname=LocalFoodCropDetail&id=29773d33-c702-451e-b903-3ce3289ae9b1",
    x: 25.5,
    y: 41.0,
    w: 26,
    h: 32
  },
  {
    id: "yunu",
    name: "玉女小番茄",
    tomatoImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/0%E7%8E%89%E5%A5%B3.png",
    labelImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/%E7%8E%89%E6%96%87%E5%AD%97.png",
    url: "https://www.google.com/search?sa=X&sca_esv=360c619fdcab9623&sxsrf=AKL5yDhY9QX2Ss6gIIp8h-vJrMT65eBKdg:1797527735229&udm=2&fbs=ACAhTvyLl1FT72rIIRCGeP12ubyAG27ulvZo18nCw2HCHA6gzXBN6cr8bsTW2SlC54p693GWHirLh6YTfpvcqlTGB6wsJEtPFgf6EraziKWg9PkICG7H0FJ-endHCw_nc8Rc2GLHO3EFcncdLX19c3dklKbkLkcj5TjD27sKltleRN7yHYn5dp_xXD6y3Yn_OwEYLpa46TGd&q=%E7%8E%89%E5%A5%B3%E5%B0%8F%E7%95%AA%E8%8C%84&ved=2ahUKEwjk-4bR-NqYAxVps1YBHZAAM7IQtKgLegQIGRAB&biw=1280&bih=551&dpr=1.5",
    x: 52.5,
    y: 12.2,
    w: 15,
    h: 26
  },
  {
    id: "saint",
    name: "聖女小番茄",
    tomatoImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/0%E8%81%96%E5%A5%B3.png",
    labelImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/%E8%81%96%E6%96%87%E6%96%87%E5%AD%97.png",
    url: "https://ezgo.ardswc.gov.tw/zh-tw/seasonal-food/3212/",
    x: 77.5,
    y: 17.5,
    w: 16,
    h: 25
  },
  {
    id: "orange",
    name: "橙蜜香小番茄",
    tomatoImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/0%E6%A9%99.png",
    labelImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/%E6%96%B0%E6%A9%99%E6%96%87%E5%AD%97.png",
    url: "https://www.mu10.com.tw/blogs/news/6579",
    x: 52.5,
    y: 81.5,
    w: 19,
    h: 22
  },
  {
    id: "colorful",
    name: "彩色番茄",
    tomatoImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/0%E5%BD%A9%E8%89%B2.png",
    labelImg: "https://raw.githubusercontent.com/Youbai8266/TomatoFish/refs/heads/main/%E5%BD%A9%E8%89%B2%E6%96%87%E5%AD%97.png",
    url: "https://ms-harvest.com/post20250215/?srsltid=AY6E961mqsBTjIugS7tQjnMqT8um3mrvS15dfMtwCfBKYZbcONiJ1n9R",
    x: 86.5,
    y: 44.5,
    w: 21,
    h: 26
  }
];

const interactiveLayer = document.getElementById("interactiveLayer");
const tomatoMap = new Map(tomatoItems.map((item) => [item.id, item]));

function renderCanvasElements() {
  const labelsHtml = tomatoItems
    .map(
      (item) => `
      <img
        src="${item.labelImg}"
        alt="${item.name}手繪字"
        class="handwriting-img"
        data-label-for="${item.id}"
        onerror="this.style.display='none';"
      />
    `
    )
    .join("");

  const hotspotsHtml = tomatoItems
    .map(
      (item) => `
      <button
        type="button"
        class="tomato-hotspot"
        data-id="${item.id}"
        aria-label="${item.name}"
        style="left: ${item.x}%; top: ${item.y}%; width: ${item.w}%; height: ${item.h}%;"
      >
        <img
          src="${item.tomatoImg}"
          alt="${item.name}"
          onerror="this.style.display='none';"
        />
      </button>
    `
    )
    .join("");

  interactiveLayer.innerHTML = labelsHtml + hotspotsHtml;
}

function setHoveredLabel(id) {
  document.querySelectorAll(".handwriting-img").forEach((img) => {
    img.classList.toggle("is-visible", id !== null && img.dataset.labelFor === id);
  });
}

interactiveLayer.addEventListener("mouseover", (e) => {
  const btn = e.target.closest(".tomato-hotspot");
  if (!btn) return;
  setHoveredLabel(btn.dataset.id);
});

interactiveLayer.addEventListener("mouseout", (e) => {
  const btn = e.target.closest(".tomato-hotspot");
  if (!btn) return;
  if (btn.contains(e.relatedTarget)) return;
  setHoveredLabel(null);
});

interactiveLayer.addEventListener("click", (e) => {
  const btn = e.target.closest(".tomato-hotspot");
  if (!btn) return;
  const item = tomatoMap.get(btn.dataset.id);
  if (!item || !item.url) return;
  window.open(item.url, "_blank", "noopener,noreferrer");
});

renderCanvasElements();