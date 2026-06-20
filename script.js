const firstNumberInput = document.getElementById('firstNumber');
const secondNumberInput = document.getElementById('secondNumber');
const resultBox = document.getElementById('result');
const buttons = document.querySelectorAll('button[data-operation]');

function sum(a, b) {
  return a + b;
}

function difference(a, b) {
  return a - b;
}

function product(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    return 'Ошибка: деление на ноль невозможно';
  }

  return a / b;
}

function getNumbers() {
  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === '' || secondValue === '' || Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    return null;
  }

  return [firstNumber, secondNumber];
}

function showResult(value, isError = false) {
  resultBox.textContent = value;
  resultBox.classList.toggle('error', isError);
}

function calculate(operation) {
  const numbers = getNumbers();

  if (!numbers) {
    showResult('Ошибка: введите два числа', true);
    return;
  }

  const [firstNumber, secondNumber] = numbers;
  const operations = {
    sum,
    difference,
    product,
    division
  };
  const result = operations[operation](firstNumber, secondNumber);

  showResult(`Результат: ${result}`, typeof result === 'string');
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    calculate(button.dataset.operation);
  });
});
