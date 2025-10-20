let data;        
let validRows = [];

let stats = {
  mean1: 0,
  std2: 0,
  mode3: 0,
  median4: 0,
  mean5: 0,
  std5: 0
};

function preload() {
  data = loadStrings('dataset.csv');
}

function setup() {
  createCanvas(800, 600);
  background(245);
  processCSV();
  computeStats();
  drawReport();
}

function processCSV() {
  for (let i = 0; i < data.length; i++) {
    if (!data[i].trim()) continue; 
    let row = data[i].split(',').map(Number);
    if (row.length < 5) continue;
    
    let rule1 = row[0] % 5 === 0;
    let rule2 = Number.isInteger(row[3]) && row[3] >= 30 && row[3] < 42;
    
    if (rule1 && rule2) validRows.push(row);
  }
}

function computeStats() {
  if (validRows.length === 0) return;

  let col1 = validRows.map(r => r[0]);
  let col2 = validRows.map(r => r[1]);
  let col3 = validRows.map(r => r[2]);
  let col4 = validRows.map(r => r[3]);
  let col5 = validRows.map(r => r[4]);

  stats.mean1 = mean(col1);
  stats.std2 = std(col2);
  stats.mode3 = mode(col3);
  stats.median4 = median(col4);
  stats.mean5 = mean(col5);
  stats.std5 = std(col5);
}

function mean(arr) {
  return arr.reduce((a,b)=>a+b,0)/arr.length;
}

function std(arr) {
  let m = mean(arr);
  return Math.sqrt(arr.reduce((a,b)=>a+(b-m)**2,0)/arr.length);
}

function median(arr) {
  arr.sort((a,b)=>a-b);
  let mid = floor(arr.length/2);
  return arr.length % 2 === 0 ? (arr[mid-1]+arr[mid])/2 : arr[mid];
}

function mode(arr) {
  let counts = {};
  arr.forEach(x => counts[x] = (counts[x]||0)+1);
  return Number(Object.keys(counts).reduce((a,b)=>counts[a]>counts[b]?a:b));
}

function drawReport() {
  background(245);

  textSize(20);
  fill(50);
  textAlign(LEFT);

  text(`Mode of column3: ${stats.mode3}`, 50, 50);
  text(`Median of column4: ${stats.median4}`, 50, 80);

  fill(255, 100, 100, 180);
  noStroke();
  ellipse(200, 250, stats.mean1*10, stats.mean1*10);

  fill(100, 150, 255, 180);
  rect(400, 400 - stats.std2*20, 50, stats.std2*20);

  for (let i = 0; i < width; i++) {
    let c = map(i, 0, width, stats.mean5, stats.std5*10);
    stroke(c, 100, 150);
    line(i, 500, i, 550);
  }


  noStroke();
  fill(80);
  textSize(16);
  text("Red circle: Mean of column1", 50, 320);
  text("Blue bar: Std of column2", 400, 420);
  text("Gradient: Mean & Std of column5", 50, 570);
}
