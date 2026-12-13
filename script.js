
document.addEventListener("DOMContentLoaded", function () {

    const display = document.getElementById("current");
    const previous = document.getElementById("previous");
    const historyList = document.getElementById("historyList");
    const clearHistory = document.getElementById("clearHistory");
    const buttons = document.querySelectorAll(".buttons button");

    let expression = "";
    let newCalculation = false;

    function updateDisplay() {
        display.textContent = expression || "0";
    }

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const number = button.dataset.number;
            const insert = button.dataset.insert;
            const action = button.dataset.action;
            const value = button.dataset.value;

            if (number !== undefined) {

                if (newCalculation) {
                    expression = "";
                    newCalculation = false;
                }

                expression += number;
                updateDisplay();

            }

            else if (insert !== undefined) {
                expression += insert;
                updateDisplay();
            }

            else if (action === "operator") {

                newCalculation = false;

                if (expression === "") return;

                if (/[+\-*/.]$/.test(expression)) {
                    expression = expression.slice(0, -1);
                }

                expression += value;
                updateDisplay();

            }

            else if (action === "decimal") {

                if (newCalculation) {
                    expression = "";
                    newCalculation = false;
                }

                expression += ".";
                updateDisplay();

            }

            else if (action === "clear") {

                expression = "";
                previous.textContent = "";
                newCalculation = false;
                updateDisplay();

            }

            else if (action === "delete") {

                expression = expression.slice(0, -1);
                updateDisplay();

            }

            else if (action === "calculate") {

                try {

                    if (!expression) return;

                    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
                        throw new Error("Invalid");
                    }

                    const result = Function(
                        '"use strict"; return (' + expression + ')'
                    )();

                    if (!Number.isFinite(result)) {
                        throw new Error("Invalid");
                    }

                    previous.textContent = expression + " =";

                    const item = document.createElement("li");
                    item.textContent = expression + " = " + result;
                    historyList.prepend(item);

                    expression = String(result);
                    newCalculation = true;
                    updateDisplay();

                } catch (error) {
                    display.textContent = "Error";
                    expression = "";
                    newCalculation = true;
                }

            }

            else if (action === "percent") {

                expression = String(Number(expression) / 100);
                updateDisplay();

            }

            else if (action === "sqrt") {

                const result = Math.sqrt(Number(expression));

                if (!Number.isFinite(result)) {
                    display.textContent = "Error";
                    expression = "";
                } else {
                    expression = String(result);
                    updateDisplay();
                }

                newCalculation = true;

            }

            else if (action === "square") {

                expression = String(Number(expression) ** 2);
                updateDisplay();
                newCalculation = true;

            }

            else if (action === "power") {

                expression += "**";
                updateDisplay();

            }

            else if (action === "sign") {

                expression = String(-Number(expression));
                updateDisplay();

            }

        });

    });

    clearHistory.addEventListener("click", function () {
        historyList.innerHTML = "";
    });

    updateDisplay();

});
