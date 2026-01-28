const matches = [
  {
    title: "India vs Australia",
    stream: "https://www.youtube.com/embed/VIDEO_ID_1"
  },
  {
    title: "Pakistan vs England",
    stream: "https://www.youtube.com/embed/VIDEO_ID_2"
  },
  {
    title: "New Zealand vs South Africa",
    stream: "https://www.youtube.com/embed/VIDEO_ID_3"
  }
];

const tilesDiv = document.getElementById("matchTiles");
const player = document.getElementById("player");

matches.forEach(match => {
  const div = document.createElement("div");
  div.className = "tile";
  div.innerText = match.title;

  div.onclick = () => {
    player.src = match.stream;
  };

  tilesDiv.appendChild(div);
});
