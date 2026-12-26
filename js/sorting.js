
async function bubbleSort() {

    let n = array.length;

    const bars = document.querySelectorAll(".array-bar");
    const sortBtn = document.getElementById("sortBtn");
    const generateBtn = document.getElementById("generateBtn");

    sortBtn.disabled = true;
    sortBtn.disabled = true;


    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            bars[j].style.backgroundColor = "#EF4444";
            bars[j + 1].style.backgroundColor = "#EF4444";

            await sleep(350);


            if (array[j] > array[j + 1]) {

                let temp = array[j];

                array[j] = array[j + 1];

                array[j + 1] = temp;

                bars[j].style.height = array[j] + "px";
                bars[j + 1].style.height = array[j + 1] + "px";

                await sleep(200);
            }

            bars[j].style.backgroundColor = "#38bdf8";
            bars[j + 1].style.backgroundColor = "#38bdf8";


        }

        bars[n - i - 1].style.backgroundColor = "#22c55e";
    }

    if(n > 0){
        bars[0].style.backgroundColor = "#22c55e";
    }

    sortBtn.disabled = false;
    generateBtn.disabled = false;

    renderArray();
}

function sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}