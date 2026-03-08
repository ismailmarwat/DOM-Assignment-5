// Task 1: Button Click Event
const btnAlert = document.getElementById('btn-alert');

btnAlert.addEventListener('click', () => {
  alert('Button Clicked Successfully');
});


// Task 2: Change Text on Click
const btnChangeText = document.getElementById('btn-change-text');
const paragraph = document.getElementById('text-to-change');

btnChangeText.addEventListener('click', () => {
  paragraph.textContent = 'Text Updated Successfully';
});


// Task 3: Background Color Change
const btnBg = document.getElementById('btn-bg');

btnBg.addEventListener('click', () => {
  // You can also use a random color or cycle through colors
  const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
});


// Task 4: Input Event (Live Typing)
const input = document.getElementById('live-input');
const typedTextSpan = document.getElementById('typed-text');

input.addEventListener('input', (e) => {
  typedTextSpan.textContent = e.target.value || '(nothing yet)';
});


// Task 5: Mouse Events (mouseenter + mouseleave)
const box = document.getElementById('hover-box');

box.addEventListener('mouseenter', () => {
  box.style.backgroundColor = '#3498db';
  box.style.color = 'white';
  box.style.borderColor = '#2980b9';
});

box.addEventListener('mouseleave', () => {
  box.style.backgroundColor = '#ecf0f1';
  box.style.color = '#2c3e50';
  box.style.borderColor = '#7f8c8d';
});


// Task 6: Double Click Event
const btnDbl = document.getElementById('btn-dblclick');

btnDbl.addEventListener('dblclick', () => {
  alert('Double Click Detected');
});
