const size = 16*16;


function main() {
    const sec = document.getElementById("sec");

    for (let i = 0; i < size; i++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("grid");
        sec.appendChild(newDiv);
    }
}

main();