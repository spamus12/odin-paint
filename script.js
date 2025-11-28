// script.js


// Make a 16 x 16 grid
// Rows and columns will be referenced separately
let gridSize = 16;
const fullSize = 800;  // in pixels
const grid = document.querySelector("#grid");

for (let row = 0; row < gridSize; row++) {

    // Create the row
    const row = document.createElement("div");
    row.classList.add("row");
    let desiredWidth = fullSize / 16;

    row.style.width = desiredWidth + "px";
    row.style.height = desiredWidth + "px";
    row.style.display = "inline-block";

    row.style.outline = "2px solid black";

    grid.appendChild(row);

    for (let col = 0; col < gridSize; col++) {

        // Create the column
        const col = document.createElement("div");
        col.classList.add("col");

        col.style.width = desiredWidth + "px";
        col.style.height = desiredWidth + "px";

        col.style.flexBasis = "auto";

        col.style.outline = "2px solid black";

        row.appendChild(col);

    }

}
