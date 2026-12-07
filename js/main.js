const size = 16*16;

function hover() {
    const divHover = document.querySelectorAll(".grid");

    divHover.forEach((elem) => {
        elem.addEventListener('mouseover', () => {
            elem.style.backgroundColor = 'black';
        });
    });
}

function main() {
    const container = document.getElementById("container");

    for (let i = 0; i < size; i++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("grid");
        container.appendChild(newDiv);
    }

    hover();
}

main();