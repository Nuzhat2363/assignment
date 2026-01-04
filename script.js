const sidebar = document.querySelector(".sidebar");
const arrowBtn = document.querySelector("#arrowBtn");

arrowBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");

  arrowBtn.innerText = sidebar.classList.contains("collapsed") ? "→" : "←";
});

const Json_url = "data.json";
fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    const task = data.tasks[0];
    showTask(task);
  });

function showTask(task) {
  const title = document.querySelector("#task-title");
  const desc = document.querySelector("#task-desc");

  if (title) title.innerText = task.task_title;
  if (desc) desc.innerText = task.task_description;

  const assetContainer = document.querySelector("#assets-container");
  task.assets.forEach((asset) => {
    const assetCard = createAssetCard(asset);
    assetContainer.appendChild(assetCard);
  });
}

function createAssetCard(asset) {
  const card = document.createElement("div");
  card.className = "asset-card";

  const header = document.createElement("div");
  header.className = "asset-header";

  const title = document.createElement("h3");
  title.innerText = asset.asset_title;

  const arrow = document.createElement("span");
  arrow.className = "asset-toggle";
  arrow.innerText = "⌄";

  header.appendChild(title);
  header.appendChild(arrow);

  const description = document.createElement("p");
  description.className = "asset-desc";
  description.innerText = asset.asset_description;
  description.style.display = "none";

  card.appendChild(header);
  card.appendChild(description);

  if (asset.asset_content_type === "video") {
    const video = document.createElement("iframe");
    video.src = asset.asset_content;
    video.width = "100%";
    video.height = "200";
    video.allowFullscreen = true;
    card.appendChild(video);
  }

  header.addEventListener("click", () => {
    const isOpen = description.style.display === "block";
    description.style.display = isOpen ? "none" : "block";

    arrow.innerText = isOpen ? "⌄" : "⌃";
  });

  return card;
}
