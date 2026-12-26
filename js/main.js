const generateBtn =
    document.getElementById("generateBtn");

generateBtn.addEventListener("click", generateArray);

const sortBtn = document.getElementById("sortBtn");

sortBtn.addEventListener("click", bubbleSort);

generateArray();