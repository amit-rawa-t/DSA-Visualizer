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

const arraySizeControl = document.getElementById("arraySize");
const arraySizeValue = document.getElementById("arraySizeValue");

arraySizeControl.addEventListener("input", function () {

    ARRAY_SIZE = Number(this.value);

    arraySizeValue.textContent = ARRAY_SIZE;

});

arraySizeControl.addEventListener("change", function () {

    generateArray();

});

const customArrayInput = document.getElementById("customArrayInput");
const createCustomArrayBtn = document.getElementById("createCustomArrayBtn");
const arrayMessage = document.getElementById("arrayMessage");

createCustomArrayBtn.addEventListener("click", function () {

    let input = customArrayInput.value.trim();

    if (input === "") {
        arrayMessage.textContent = "Please enter some numbers.";
        return;
    }

    let newArray = input.split(",").map(Number);

    if (newArray.some(num => !Number.isFinite(num))) {
        arrayMessage.textContent = "Please enter valid numbers separated by commas.";
        return;
    }

    if (newArray.length < 5 || newArray.length > 50) {
        arrayMessage.textContent = "Enter between 5 and 50 numbers.";
        return;
    }

    array = newArray;

    ARRAY_SIZE = array.length;

    document.getElementById("arraySize").value = ARRAY_SIZE;
    document.getElementById("arraySizeValue").textContent = ARRAY_SIZE;

    renderArray();

    arrayMessage.textContent = "Custom array created successfully!";
});