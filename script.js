

let operationScreen = document.querySelector(".operationPart")
let resultScreen = document.querySelector(".resultPart")
// let opsValue = document.querySelector(".buttonOps")
// console.log(opsValue);



let currentValue = ""
let resultValue = ""
let resultClicked = false

function clearBtn() {
    console.log("clear");
    operationScreen.textContent = ""
    resultScreen.textContent = ""
}


function submit() {
    
    try {
        console.log("submit button clicked");
        operationScreen.style.display = "none"
        resultScreen.style.display = "block"
        result = eval(currentValue).toString();
        resultValue = result
        resultScreen.textContent = resultValue
        operationScreen.textContent = resultValue
        resultClicked = true
        // console.log(resultValue);
    } catch (error) {
        console.log("SYNTAX ERROR");
        resultScreen.textContent = "SYNTAX ERROR"
    }

}

function appendToDisplay(value) {
    console.log("buttons clicked");
    operationScreen.style.display = "block"
    resultScreen.style.display = "none"

    operationScreen.textContent += value
    currentValue = operationScreen.textContent
    console.log(currentValue)
    // console.log(resultValue)
    
}

function appendOpsToDisplay(value) {
    console.log("buttons clicked");
    operationScreen.style.display = "block"
    resultScreen.style.display = "none"

    if (resultClicked == true) {
        operationScreen.textContent += value
    }else{
        
        operationScreen.textContent += value
        currentValue = operationScreen.textContent
    }
    
}

// console.log(currentValue);
