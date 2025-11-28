// script.js


// Change color when mouse hovers over
// With every new interaction, increase its opacity
function addColor(event) {
    let t = event.target;
    t.style.backgroundColor = "black";
    
    if (t.style.opacity === "") t.style.opacity = "0.05";

    else {
        let opacity = parseFloat(t.style.opacity);
        opacity += 0.05;
        t.style.opacity = opacity;
    }
}


// Prompt the user, clear the grid and draw a new one
function resizeGrid(event) {
    let newSize = prompt("Enter a new size. The number will be the length of one side.");
    if (newSize > 100) {
        alert("Warning: keep grid size less than 100");
        return;
    }

    let cells = document.querySelectorAll(".row");
    cells.forEach(element => {
        element.remove();
    });

    drawGrid(newSize);
}


// Make a grid with a specified size
// Rows and columns will be referenced separately
function drawGrid(gridSize) {
    const fullSize = 800;  // in pixels
    const grid = document.querySelector("#grid");

    for (let row = 0; row < gridSize; row++) {

        // Create the row
        const row = document.createElement("div");
        row.classList.add("row");
        row.classList.add("cell");
        let desiredWidth = fullSize / gridSize;

        row.style.width = desiredWidth + "px";
        row.style.height = desiredWidth + "px";
        row.style.display = "flex";

        row.style.outline = "1px solid black";

        row.addEventListener("mouseover", addColor);

        grid.appendChild(row);

        for (let col = 0; col < gridSize; col++) {

            // Create the column
            const col = document.createElement("div");
            col.classList.add("col");
            col.classList.add("cell");

            col.style.width = desiredWidth + "px";
            col.style.height = desiredWidth + "px";

            col.style.flexShrink = "0";

            col.style.outline = "1px solid black";

            col.addEventListener("mouseover", addColor);

            row.appendChild(col);

        }

    }
}

drawGrid(16);
