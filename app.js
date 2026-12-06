function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

const first = document.getElementById("a");
const second = document.getElementById("b");
const result = document.getElementById("result");
const buttons = document.querySelectorAll("#operations button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const a = Number(first.value);
        const b = Number(second.value);
        const op = button.dataset.op;

        if (
            first.value.trim() === "" ||
            second.value.trim() === "" ||
            !Number.isFinite(a) ||
            !Number.isFinite(b)
        ) {
            result.textContent = "Please enter two valid numbers.";
            return;
        }

        if (op === "/" && b === 0) {
            result.textContent = "Cannot divide by zero.";
            return;
        }

        let answer;

        switch (op) {
            case "+":
                answer = add(a, b);
                break;

            case "-":
                answer = subtract(a, b);
                break;

            case "*":
                answer = multiply(a, b);
                break;

            case "/":
                answer = divide(a, b);
                break;
        }

        result.textContent = "Result: " + answer;
    });
});