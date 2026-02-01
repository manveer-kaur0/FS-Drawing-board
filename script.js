const svg = document.getElementById("drawingArea");

let isDrawing = false;
let currentPolyline = null;
let points = "";
svg.addEventListener("mousedown", function (e) {
  isDrawing = true;
  points = "";
  const { x, y } = getMousePosition(e);
  currentPolyline = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polyline"
  );
  points += `${x},${y} `;
  currentPolyline.setAttribute("points", points);
  currentPolyline.setAttribute("fill", "none");
  currentPolyline.setAttribute("stroke", "#08053e");
  currentPolyline.setAttribute("stroke-width", "2.5");
  currentPolyline.setAttribute("stroke-linecap", "round");
  currentPolyline.setAttribute("stroke-linejoin", "round");
  svg.appendChild(currentPolyline);
});

svg.addEventListener("mousemove", function (e) {
  if (!isDrawing) return;

  const { x, y } = getMousePosition(e);
  points += `${x},${y} `;
  currentPolyline.setAttribute("points", points);
});

svg.addEventListener("mouseup", function () {
  isDrawing = false;
});

svg.addEventListener("mouseleave", function () {
  isDrawing = false;
});
function getMousePosition(event) {
  const rect = svg.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}
