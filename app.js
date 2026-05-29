
const container = document.getElementById("games-container");
const search = document.getElementById("search");

let games = Object.entries(GAMES_DATA.DATA);

games.sort((a, b) => a[1].size - b[1].size);

function formatSize(bytes){
return (bytes / (1024**3)).toFixed(2) + " GB";
}

function render(list){

container.innerHTML = "";

list.forEach(([url, game]) => {

const card = document.createElement("div");
card.className = "game-card";

card.innerHTML = `
<img src="${game.cover_url}">
<div class="game-info">
<h2>${game.name}</h2>

<p><strong>Version:</strong> ${game.version}</p>
<p><strong>Region:</strong> ${game.region}</p>
<p><strong>FW:</strong> ${game.min_fw}</p>
<p><strong>Size:</strong> ${formatSize(game.size)}</p>

<a class="download-btn" href="${url}" target="_blank">
DOWNLOAD
</a>

</div>
`;

container.appendChild(card);

});

}

render(games);

search.addEventListener("input", () => {

const value = search.value.toLowerCase();

const filtered = games.filter(([url, game]) =>
game.name.toLowerCase().includes(value)
);

render(filtered);

});
