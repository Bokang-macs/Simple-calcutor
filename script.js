// 1. Declare variables and get elements from HTML
const firstNumberInput = document.getElementById("first-number");
const secondNumberInput = document.getElementById("second-number");
const operationSelect = document.getElementById("operation");
const calculateButton = document.getElementById("calculate");
const clearButton = document.getElementById("clear");
const downloadButton = document.getElementById("download");
const resultParagraph = document.getElementById("result");
const historyList = document.getElementById("history-list");

// 2. Create an array to store calculation history
let calculationHistory = [];

// 3. Add click event to Calculate button
calculateButton.addEventListener("click",  ()=> {
    let firstValue = firstNumberInput.value;
    let secondValue = secondNumberInput.value;
    let operation = operationSelect.value;

    // Check if inputs are empty
    if (firstValue === "" || secondValue === "" || operation === "") {
        resultParagraph.textContent = "Please enter both numbers and select an operation.";
        resultParagraph.style.color = "#ef4444";
        return;
    }

    let firstNumber = Number(firstValue);//It takes the value from the first input box and converts it into a number.
    let secondNumber = Number(secondValue);
    let answer;
    let operatorSymbol;

    // Perform calculation
    if (operation === "add") {
        answer = firstNumber + secondNumber;
        operatorSymbol = "+";
    } else if (operation === "subtract") {
        answer = firstNumber - secondNumber;
        operatorSymbol = "-";
    } else if (operation === "multiply") {
        answer = firstNumber * secondNumber;
        operatorSymbol = "x";
    } else if (operation === "divide") {
        if (secondNumber === 0) {
            resultParagraph.textContent = "You cannot divide by 0.";
            resultParagraph.style.color = "#ef4444";
            return;
        }
        answer = firstNumber / secondNumber;
        operatorSymbol = "÷";
    }

    // Show result
    resultParagraph.textContent = "Result: " + answer;
    resultParagraph.style.color = "#22c55e";

    // Create calculation string
    let calculationText = `${firstNumber} ${operatorSymbol} ${secondNumber} = ${answer}`;

    // Save to history array
    calculationHistory.push(calculationText);

    // Add to history list on the page
    let listItem = document.createElement("li");
    listItem.textContent = calculationText;
    historyList.appendChild(listItem);

    // Clear inputs after calculation
    firstNumberInput.value = "";
    secondNumberInput.value = "";
    operationSelect.value = "";
});

// 4. Add click event to Clear button
clearButton.addEventListener("click",  ()=> {
    firstNumberInput.value = "";
    secondNumberInput.value = "";
    operationSelect.value = "";
    resultParagraph.textContent = "Result will appear here";
    resultParagraph.style.color = "#22c55e";
});

// 5. Add click event to Download TXT button
downloadButton.addEventListener("click", function () {
    if (calculationHistory.length === 0) {
        resultParagraph.textContent = "No calculations to save yet.";
        resultParagraph.style.color = "#ef4444";
        return;
    }

    // Join all calculations into one text
    let fileContent = calculationHistory.join("\n");//.join() takes all items in an array and combines them into one string.
    
    // Create a Blob object
    let blob = new Blob([fileContent], { type: "text/plain" });//A Blob is basically a JavaScript object that represents file-like raw data.
    //“Take this text/data and package it so the browser can treat it like a real file.”

    // Create a temporary download link
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);//This line gives the link a file URL that points to the Blob.
    link.download = "Your-history.txt";

    // Trigger file download
    link.click();
});