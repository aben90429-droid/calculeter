const display = document.getElementById('display');

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = 'are you stuped?';
  }
  if (display.value === 'NaN') {
    display.value = 'undefined';
  }
  if (display.value === '2') {
    display.value = 'idk ask your a** '
  }
  console.log(display.value);
}


