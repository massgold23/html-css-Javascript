const countOutput = document.querySelector('#count');
const decreaseButton = document.querySelector('#decrease');
const resetButton = document.querySelector('#reset');
const increaseButton = document.querySelector('#increase');

let count = 0;

function updateCount(nextCount) {
  count = nextCount;
  countOutput.textContent = count;
}

decreaseButton.addEventListener('click', () => {
  updateCount(count - 1);
});

resetButton.addEventListener('click', () => {
  updateCount(0);
});

increaseButton.addEventListener('click', () => {
  updateCount(count + 1);
});
