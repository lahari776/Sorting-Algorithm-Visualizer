let array = [];
const delay = 200;

/* ---------------- Utility Functions ---------------- */

function generateArray() {
  const input = document.getElementById("userInput").value;
  array = [];

  if (input.trim() !== "") {
    array = input.split(",").map(Number).filter(n => !isNaN(n));
  } else {
    for (let i = 0; i < 10; i++) {
      array.push(Math.floor(Math.random() * 90) + 10);
    }
  }

  drawArray();
}

function drawArray() {
  const container = document.getElementById("array");
  container.innerHTML = "";

  const maxVal = Math.max(...array);

  array.forEach(value => {
    const bar = document.createElement("div");
    bar.classList.add("bar");

    bar.style.height = (value / maxVal) * 300 + "px";
    bar.textContent = value;

    container.appendChild(bar);
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ---------------- Bubble Sort ---------------- */

async function bubbleSort() {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        drawArray();
        await sleep(delay);
      }
    }
  }
}

/* ---------------- Selection Sort ---------------- */

async function selectionSort() {
  for (let i = 0; i < array.length; i++) {
    let min = i;

    for (let j = i + 1; j < array.length; j++) {
      if (array[j] < array[min]) min = j;
      await sleep(delay);
    }

    [array[i], array[min]] = [array[min], array[i]];
    drawArray();
    await sleep(delay);
  }
}

/* ---------------- Insertion Sort ---------------- */

async function insertionSort() {
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;

    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      j--;
      drawArray();
      await sleep(delay);
    }

    array[j + 1] = key;
    drawArray();
    await sleep(delay);
  }
}

/* ---------------- Quick Sort ---------------- */

async function quickSortStart() {
  await quickSort(0, array.length - 1);
}

async function quickSort(low, high) {
  if (low < high) {
    let pi = await partition(low, high);
    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}

async function partition(low, high) {
  let pivot = array[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
      drawArray();
      await sleep(delay);
    }
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  drawArray();
  await sleep(delay);
  return i + 1;
}

/* ---------------- Merge Sort ---------------- */

async function mergeSortStart() {
  await mergeSort(array, 0, array.length - 1);
}

async function mergeSort(arr, l, r) {
  if (l >= r) return;

  let m = Math.floor((l + r) / 2);
  await mergeSort(arr, l, m);
  await mergeSort(arr, m + 1, r);
  await merge(arr, l, m, r);
}

async function merge(arr, l, m, r) {
  let left = arr.slice(l, m + 1);
  let right = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    arr[k++] = left[i] < right[j] ? left[i++] : right[j++];
    drawArray();
    await sleep(delay);
  }

  while (i < left.length) {
    arr[k++] = left[i++];
    drawArray();
    await sleep(delay);
  }

  while (j < right.length) {
    arr[k++] = right[j++];
    drawArray();
    await sleep(delay);
  }
}

/* ---------------- Initial Render ---------------- */

generateArray();
