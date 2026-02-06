const display = document.getElementById('display');

function appendValue(value) {
    display.value += value;  // Add the button value to the display
}

function clearDisplay() {
    display.value = ''; // Clear the display
}

function calculate() {
    if (display.value === '') return; // Prevent empty input
    try {
        // Replace × and ÷ if you use them (optional)
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        display.value = Function('"use strict";return (' + expression + ')')();
    } catch (error) {
        display.value = 'Error'; // Show error if input is invalid
    }
}
