console.log("Visualization JS loaded!");

let array = [];

const ARRAY_SIZE = 25;

function generateArray() {

    array = [];

    for (let i = 0; i < ARRAY_SIZE; i++) {

        let randomValue =
            Math.floor(Math.random() * 300) + 20;

        array.push(randomValue);
    }

    console.log(array);

    renderArray();
}

function renderArray() {

    const container =
        document.getElementById("array-container");

    container.innerHTML = "";

    array.forEach((value) => {

        const bar = document.createElement("div");

        bar.classList.add("array-bar");

        bar.style.height = value + "px";

        container.appendChild(bar);

    });
}