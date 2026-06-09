const container = document.getElementById("array-container");
const sizeSlider = document.getElementById("size-slider");
const speedSlider = document.getElementById("speed-slider");
const generateBtn = document.getElementById("generate-btn");
const sortBtns = document.querySelectorAll(".sort-btn");

let array = [];
let delay = 510 - speedSlider.value;

function generateArray() {
    container.innerHTML = "";
    array = [];
    let size = sizeSlider.value;
    for (let i = 0; i < size; i++) {
        let value = Math.floor(Math.random() * 90) + 10;
        array.push(value);
        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}%`;
        bar.style.width = `${100 / size}%`; 
        container.appendChild(bar);
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function swap(el1, el2) {
    let temp = el1.style.height;
    el1.style.height = el2.style.height;
    el2.style.height = temp;
}

function toggleControls(disabled) {
    generateBtn.disabled = disabled;
    sizeSlider.disabled = disabled;
    sortBtns.forEach(btn => btn.disabled = disabled);
}

// 1. Bubble Sort
async function bubbleSort() {
    let bars = document.querySelectorAll(".bar");
    let n = bars.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            bars[j].style.backgroundColor = "#ff4d4d"; // Red: Compairing
            bars[j + 1].style.backgroundColor = "#ff4d4d";
            await sleep(delay);
            if (parseInt(bars[j].style.height) > parseInt(bars[j + 1].style.height)) {
                swap(bars[j], bars[j + 1]);
            }
            bars[j].style.backgroundColor = "#03dac6";
            bars[j + 1].style.backgroundColor = "#03dac6";
        }
        bars[n - i - 1].style.backgroundColor = "#bb86fc"; // Purple: Sorted
    }
    bars[0].style.backgroundColor = "#bb86fc";
}

// 2. Selection Sort
async function selectionSort() {
    let bars = document.querySelectorAll(".bar");
    let n = bars.length;
    for(let i = 0; i < n; i++) {
        let min_idx = i;
        bars[i].style.backgroundColor = "#3700b3"; // Deep Blue: Current Target
        for(let j = i + 1; j < n; j++) {
            bars[j].style.backgroundColor = "#ff4d4d"; // Red: Scanning
            await sleep(delay);
            if(parseInt(bars[j].style.height) < parseInt(bars[min_idx].style.height)) {
                if(min_idx !== i) bars[min_idx].style.backgroundColor = "#03dac6";
                min_idx = j;
                bars[min_idx].style.backgroundColor = "#ffb300"; // Orange: Current Min
            } else {
                bars[j].style.backgroundColor = "#03dac6";
            }
        }
        await sleep(delay);
        swap(bars[min_idx], bars[i]);
        bars[min_idx].style.backgroundColor = "#03dac6";
        bars[i].style.backgroundColor = "#bb86fc"; 
    }
}

// 3. Insertion Sort
async function insertionSort() {
    let bars = document.querySelectorAll(".bar");
    let n = bars.length;
    bars[0].style.backgroundColor = "#bb86fc";
    for(let i = 1; i < n; i++) {
        let j = i - 1;
        let keyHeight = bars[i].style.height;
        bars[i].style.backgroundColor = "#3700b3";
        await sleep(delay);

        while(j >= 0 && parseInt(bars[j].style.height) > parseInt(keyHeight)) {
            bars[j].style.backgroundColor = "#ff4d4d";
            bars[j + 1].style.height = bars[j].style.height;
            j--;
            await sleep(delay);
            for(let k = i; k >= 0; k--) bars[k].style.backgroundColor = "#bb86fc";
        }
        bars[j + 1].style.height = keyHeight;
        for(let k = 0; k <= i; k++) bars[k].style.backgroundColor = "#bb86fc";
    }
}

// 4. Quick Sort
async function partition(bars, l, r) {
    let pivot = parseInt(bars[r].style.height);
    bars[r].style.backgroundColor = "#ff007f"; // Pink: Pivot Element
    let i = l - 1;
    for(let j = l; j <= r - 1; j++) {
        bars[j].style.backgroundColor = "#ffff00"; // Yellow: Element being evaluated
        await sleep(delay);
        if(parseInt(bars[j].style.height) < pivot) {
            i++;
            swap(bars[i], bars[j]);
            bars[i].style.backgroundColor = "#ffb300";
        } else {
            bars[j].style.backgroundColor = "#03dac6";
        }
    }
    await sleep(delay);
    swap(bars[i + 1], bars[r]);
    bars[r].style.backgroundColor = "#03dac6";
    bars[i + 1].style.backgroundColor = "#bb86fc";
    for(let k = 0; k < bars.length; k++) {
        if(bars[k].style.backgroundColor !== "rgb(187, 134, 252)") bars[k].style.backgroundColor = "#03dac6";
    }
    return i + 1;
}

async function quickSortHelper(bars, l, r) {
    if(l <= r) {
        let pi = await partition(bars, l, r);
        await quickSortHelper(bars, l, pi - 1);
        await quickSortHelper(bars, pi + 1, r);
    }
}

async function quickSort() {
    let bars = document.querySelectorAll(".bar");
    await quickSortHelper(bars, 0, bars.length - 1);
    for(let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = "#bb86fc";
}

// 5. Merge Sort
async function merge(bars, l, m, r) {
    let n1 = m - l + 1;
    let n2 = r - m;
    let left = new Array(n1);
    let right = new Array(n2);

    for (let i = 0; i < n1; i++) {
        await sleep(delay);
        bars[l + i].style.backgroundColor = "#ff4d4d";
        left[i] = bars[l + i].style.height;
    }
    for (let i = 0; i < n2; i++) {
        await sleep(delay);
        bars[m + 1 + i].style.backgroundColor = "#ffff00";
        right[i] = bars[m + 1 + i].style.height;
    }
    await sleep(delay);

    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        await sleep(delay);
        if (parseInt(left[i]) <= parseInt(right[j])) {
            bars[k].style.height = left[i];
            i++;
        } else {
            bars[k].style.height = right[j];
            j++;
        }
        bars[k].style.backgroundColor = "#bb86fc";
        k++;
    }
    while (i < n1) {
        await sleep(delay);
        bars[k].style.height = left[i];
        bars[k].style.backgroundColor = "#bb86fc";
        i++;
        k++;
    }
    while (j < n2) {
        await sleep(delay);
        bars[k].style.height = right[j];
        bars[k].style.backgroundColor = "#bb86fc";
        j++;
        k++;
    }
}

async function mergeSortHelper(bars, l, r) {
    if(l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    await mergeSortHelper(bars, l, m);
    await mergeSortHelper(bars, m + 1, r);
    await merge(bars, l, m, r);
}

async function mergeSort() {
    let bars = document.querySelectorAll(".bar");
    await mergeSortHelper(bars, 0, bars.length - 1);
}

// ---------------- UI CONTROLS ---------------- //
window.onload = generateArray;
generateBtn.addEventListener("click", generateArray);
sizeSlider.addEventListener("input", generateArray);
speedSlider.addEventListener("input", () => {
    delay = 510 - speedSlider.value;
});

document.getElementById("bubble-btn").addEventListener("click", async () => {
    toggleControls(true); await bubbleSort(); toggleControls(false);
});
document.getElementById("selection-btn").addEventListener("click", async () => {
    toggleControls(true); await selectionSort(); toggleControls(false);
});
document.getElementById("insertion-btn").addEventListener("click", async () => {
    toggleControls(true); await insertionSort(); toggleControls(false);
});
document.getElementById("quick-btn").addEventListener("click", async () => {
    toggleControls(true); await quickSort(); toggleControls(false);
});
document.getElementById("merge-btn").addEventListener("click", async () => {
    toggleControls(true); await mergeSort(); toggleControls(false);
});