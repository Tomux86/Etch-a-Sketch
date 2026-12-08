function createGrid(size, n) {
    const squareSize = 960 / n;
    const container = document.getElementById("container");
    
    for (let i = 0; i < size; i++) {
        const newDiv = document.createElement("div");
        newDiv.style.width = `${squareSize}px`;
        newDiv.style.height = `${squareSize}px`;
        newDiv.classList.add("grid");
        container.appendChild(newDiv);
    }
}

function deleteGrid() {
    const delDiv = document.querySelectorAll(".grid");

    delDiv.forEach((elem) => {
        elem.remove();
    });
}

function hover() {
    const divHover = document.querySelectorAll(".grid");

    divHover.forEach((elem) => {
        elem.addEventListener('mouseover', () => {
            elem.style.backgroundColor = 'black';
        });
    });
}

function main() {
    let size = 16*16;

    createGrid(size, 16);
    hover();

    const btn = document.getElementById("btn");

    btn.addEventListener('click', () => {
        let n = prompt("Change grid size (max 100): ");
        size = n*n;
    
        deleteGrid();

        createGrid(size, n);
        hover();
    });
}

main();