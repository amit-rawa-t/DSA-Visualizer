const generateBtn =
    document.getElementById("generateBtn");

generateBtn.addEventListener("click", generateArray);

const sortBtn = document.getElementById("sortBtn");

sortBtn.addEventListener("click", bubbleSort);

document.getElementById("selectionSortBtn").addEventListener("click", selectionSort);

const insertionSortBtn = document.getElementById("insertionSortBtn");

insertionSortBtn.addEventListener("click", insertionSort);

const mergeSortBtn = document.getElementById("mergeSortBtn");

mergeSortBtn.addEventListener("click", mergeSortVisualization);

generateArray();