let animationSpeed = 50;

let isSorting = false;

let isPaused = false;

let currentTimeout = null;

let remainingTime = 0;

let sleepStartTime = 0;

let finishSleep = null;


let comparisons = 0;
let swaps = 0;
let startTime = 0;

function resetStatistics() {
    comparisons = 0;
    swaps = 0;
    startTime = performance.now();

    document.getElementById("comparisonsCount").textContent = 0;
    document.getElementById("swapsCount").textContent = 0;
    document.getElementById("executionTime").textContent = "0 ms";
}

function updateComparisons() {
    comparisons++;
    document.getElementById("comparisonsCount").textContent = comparisons;
}

function updateSwaps() {
    swaps++;
    document.getElementById("swapsCount").textContent = swaps;
}

function updateExecutionTime() {
    let time = (performance.now() - startTime).toFixed(2);

    document.getElementById("executionTime").textContent =
        time + " ms";
}


function startSleepTimer() {

    sleepStartTime = Date.now();

    currentTimeout = setTimeout(() => {

        currentTimeout = null;

        remainingTime = 0;

        let resolve = finishSleep;

        finishSleep = null;

        if (resolve) {
            resolve();
        }

    }, remainingTime);

}


function pauseAnimation() {

    if (!isSorting || isPaused) return;

    isPaused = true;

    if (currentTimeout !== null) {

        clearTimeout(currentTimeout);

        remainingTime -= Date.now() - sleepStartTime;

        currentTimeout = null;

    }

    document.getElementById("pauseBtn").disabled = true;
    document.getElementById("resumeBtn").disabled = false;

}


function resumeAnimation() {

    if (!isSorting || !isPaused) return;

    isPaused = false;

    if (finishSleep && currentTimeout === null) {
        startSleepTimer();
    }

    document.getElementById("pauseBtn").disabled = false;
    document.getElementById("resumeBtn").disabled = true;

}

function startAnimationControls() {

    isSorting = true;
    isPaused = false;

    document.getElementById("pauseBtn").disabled = false;
    document.getElementById("resumeBtn").disabled = true;

}


function stopAnimationControls() {

    isSorting = false;
    isPaused = false;

    document.getElementById("pauseBtn").disabled = true;
    document.getElementById("resumeBtn").disabled = true;

}

document.getElementById("pauseBtn").addEventListener("click", pauseAnimation);

document.getElementById("resumeBtn").addEventListener("click", resumeAnimation);

async function bubbleSort() {

    startAnimationControls();
    resetStatistics();

    let n = array.length;

    const bars = document.querySelectorAll(".array-bar");
    const sortBtn = document.getElementById("sortBtn");
    const generateBtn = document.getElementById("generateBtn");

    sortBtn.disabled = true;
    document.getElementById("selectionSortBtn").disabled = true;
    document.getElementById("insertionSortBtn").disabled = true;
    document.getElementById("mergeSortBtn").disabled = true;
    generateBtn.disabled = true;


    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            bars[j].style.backgroundColor = "#EF4444";
            bars[j + 1].style.backgroundColor = "#EF4444";

            await sleep(350);

            updateComparisons();

            if (array[j] > array[j + 1]) {

                let temp = array[j];

                array[j] = array[j + 1];

                array[j + 1] = temp;

                updateSwaps();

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
    document.getElementById("selectionSortBtn").disabled = false;
    document.getElementById("insertionSortBtn").disabled = false;
    document.getElementById("mergeSortBtn").disabled = false;
    generateBtn.disabled = false;

    renderArray();

    stopAnimationControls();

    updateExecutionTime();
}


async function selectionSort(){

    startAnimationControls();

    resetStatistics();

    let n = array.length;

    console.log("Selection Sort started!");

    const bars = document.querySelectorAll(".array-bar");

    const sortBtn = document.getElementById("sortBtn");
    const selectionSortBtn = document.getElementById("selectionSortBtn");
    const generateBtn = document.getElementById("generateBtn");

    sortBtn.disabled = true;
    selectionSortBtn.disabled = true;
    document.getElementById("insertionSortBtn").disabled = true;
    document.getElementById("mergeSortBtn").disabled = true;
    generateBtn.disabled = true;

    bars.forEach(bar => {
        bar.style.backgroundColor = "#38bdf8";
    });

    for(let i = 0; i < n - 1; i++){

        let mindex = i;

        bars[mindex].style.backgroundColor = "#EF4444";

        for(let j = i + 1; j < n; j++){

            bars[j].style.backgroundColor = "#F59E0B";

            await sleep(350);


            updateComparisons();

            if(array[j] < array[mindex]){

                bars[mindex].style.backgroundColor = "#38bdf8";

                mindex = j;

                bars[mindex].style.backgroundColor = "#EF4444";
            }
            else{

                bars[j].style.backgroundColor = "#38bdf8";

            }
        }

        if (mindex !== i) {

            let temp = array[i];
            array[i] = array[mindex];
            array[mindex] = temp;

            updateSwaps();

            bars[i].style.height = array[i] + "px";

            bars[mindex].style.height = array[mindex] + "px";

            bars[i].style.backgroundColor = "#22c55e";

            bars[mindex].style.backgroundColor = "#38bdf8";

            await sleep(300);
        }

        bars[i].style.backgroundColor = "#22c55e";

        await sleep(300);
    }

    if(n > 0){
        bars[n - 1].style.backgroundColor = "#22c55e";
    }

    updateExecutionTime();

    sortBtn.disabled = false;
    selectionSortBtn.disabled = false;
    document.getElementById("insertionSortBtn").disabled = false;
    document.getElementById("mergeSortBtn").disabled = false;
    generateBtn.disabled = false;

    stopAnimationControls();
}

async function insertionSort() {

    startAnimationControls();

    resetStatistics();

    let n = array.length;

    const bars = document.querySelectorAll(".array-bar");

    const sortBtn = document.getElementById("sortBtn");
    const selectionSortBtn = document.getElementById("selectionSortBtn");
    const insertionSortBtn = document.getElementById("insertionSortBtn");
    const generateBtn = document.getElementById("generateBtn");

    sortBtn.disabled = true;
    selectionSortBtn.disabled = true;
    insertionSortBtn.disabled = true;
    document.getElementById("mergeSortBtn").disabled = true;
    generateBtn.disabled = true;

    bars.forEach(bar => {
        bar.style.backgroundColor = "#38bdf8";
    });

    for (let i = 1; i < n; i++) {

        let key = array[i];

        let j = i - 1;

        bars[i].style.backgroundColor = "#EF4444";

        while (j >= 0) {

            updateComparisons();

            if (array[j] > key) {

                bars[j].style.backgroundColor = "#F59E0B";

                await sleep(350);

                array[j + 1] = array[j];

                bars[j + 1].style.height = array[j + 1] + "px";

            
                updateSwaps();

                bars[j].style.backgroundColor = "#38bdf8";

                j--;

                await sleep(250);

            } else {
                break;
            }
        }

        array[j + 1] = key;

        bars[j + 1].style.height = key + "px";

        for (let k = 0; k <= i; k++) {
            bars[k].style.backgroundColor = "#22c55e";
        }

        await sleep(400);
    }

    bars.forEach(bar => {
        bar.style.backgroundColor = "#22c55e";
    });

    updateExecutionTime();

    sortBtn.disabled = false;
    selectionSortBtn.disabled = false;
    insertionSortBtn.disabled = false;
    document.getElementById("mergeSortBtn").disabled = false;
    generateBtn.disabled = false;

    stopAnimationControls();
}


function mergeSort(arr) {

    if (arr.length <= 1) {
        return arr;
    }

    let mid = Math.floor(arr.length / 2);

    let left = arr.slice(0, mid);
    let right = arr.slice(mid);

    left = mergeSort(left);
    right = mergeSort(right);

    return merge(left, right);

}

function merge(left, right) {

    let result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        if (left[i] < right[j]) {

            result.push(left[i]);
            i++;

        } else {

            result.push(right[j]);
            j++;

        }
    }

    while (i < left.length) {

        result.push(left[i]);
        i++;

    }

    
    while (j < right.length) {

        result.push(right[j]);
        j++;

    }

    return result;
}



async function mergeSortVisualization() {

    startAnimationControls();

    resetStatistics();

    const sortBtn = document.getElementById("sortBtn");
    const selectionSortBtn = document.getElementById("selectionSortBtn");
    const insertionSortBtn = document.getElementById("insertionSortBtn");
    const mergeSortBtn = document.getElementById("mergeSortBtn");
    const generateBtn = document.getElementById("generateBtn");

    sortBtn.disabled = true;
    selectionSortBtn.disabled = true;
    insertionSortBtn.disabled = true;
    mergeSortBtn.disabled = true;
    generateBtn.disabled = true;

    let indexedArray = array.map((value, index) => ({
        value: value,
        index: index
    }));

    let sortedArray = await animatedMergeSort(indexedArray);

    array = sortedArray.map(item => item.value);

    const bars = document.querySelectorAll(".array-bar");

    bars.forEach(bar => {
        bar.style.backgroundColor = "#22c55e";
    });

    renderArray();

    updateExecutionTime();

    sortBtn.disabled = false;
    selectionSortBtn.disabled = false;
    insertionSortBtn.disabled = false;
    mergeSortBtn.disabled = false;
    generateBtn.disabled = false;

    stopAnimationControls();
}


async function animatedMergeSort(arr, start = 0) {

    if (arr.length <= 1) {
        return arr;
    }

    let mid = Math.floor(arr.length / 2);

    let left = arr.slice(0, mid);
    let right = arr.slice(mid);

    left = await animatedMergeSort(left, start);

    right = await animatedMergeSort(right, start + mid);

    return await animatedMerge(left, right, start);
}

async function animatedMerge(left, right, start) {

    let result = [];

    let i = 0;
    let j = 0;

    const bars = document.querySelectorAll(".array-bar");

    while (i < left.length && j < right.length) {

        let position = start + result.length;

        bars[position].style.backgroundColor = "#F59E0B";

        await sleep(300);
        
        updateComparisons();

        if (left[i].value <= right[j].value) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    while (i < left.length) {
        result.push(left[i]);
        i++;
    }

    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    for (let k = 0; k < result.length; k++) {

        let position = start + k;

        bars[position].style.height =
            result[k].value + "px";

        bars[position].style.backgroundColor = "#38bdf8";

        updateSwaps();

        await sleep(200);
    }

    return result;
}

function updateSpeed(value){

    animationSpeed = Number(value);

    document.getElementById("speedValue").textContent =  animationSpeed + "%";

    console.log("Current speed:", animationSpeed);
}

const speedControl = document.getElementById("speedControl");

speedControl.addEventListener("input", function () {

    updateSpeed(this.value);

});


function sleep(ms) {

    let adjustedDelay =
        ms * Math.pow(2, (50 - animationSpeed) / 25);

    return new Promise(resolve => {

        remainingTime = adjustedDelay;

        finishSleep = resolve;

        if (!isPaused) {

            startSleepTimer();

        }

    });

}

