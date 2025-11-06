let nextWeight;
let leftWeights = new Set();
let rightWeights = new Set();

document.addEventListener("DOMContentLoaded", function () {
  loadSaveState();
  nextWeight = generateWeight();
  document.getElementById("next-weight").textContent = `${nextWeight}kg`;
  addWeight();
});

function generateWeight() {
  return Math.floor(Math.random() * 10) + 1;
}

function addWeight() {
  const seesaw = document.getElementById("seesaw");
  const seesawTop = document.getElementById("seesaw-top");
  const weightObject = document.createElement("div");

  weightObject.className = "weight-object";
  weightObject.id = "weight-preview";
  seesaw.appendChild(weightObject);

  const weightPreview = weightObject;
  const weightLog = document.getElementById("weight-log");

  seesawTop.addEventListener("mousemove", function (e) {
    const rect = seesaw.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const previewSize = 40 + nextWeight * 2;

    weightObject.style.width = previewSize + "px";
    weightObject.style.height = previewSize + "px";
    weightObject.style.left = x + "px";
    weightObject.style.top = -previewSize + "px";
    weightObject.style.opacity = 0.6;
    weightPreview.innerText = nextWeight;
    weightObject.classList.add("preview");
  });

  seesawTop.addEventListener("mouseleave", function () {
    weightPreview.classList.remove("preview");
    weightObject.style.opacity = 0;
  });

  seesawTop.addEventListener("click", function (e) {
    e.stopPropagation();
    const rect = seesaw.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const currentWeight = nextWeight;
    const size = 40 + currentWeight * 2;
    const y = -size;

    const seesawCenter = rect.left + rect.width / 2 - rect.left;
    const distance = x - seesawCenter;
    nextWeight = generateWeight();
    document.getElementById("next-weight").innerText = `${nextWeight}kg`;

    const newWeight = document.createElement("div");
    newWeight.classList.add("weight-object", "placed");
    newWeight.style.width = size + "px";
    newWeight.style.height = size + "px";
    newWeight.style.left = x + "px";
    newWeight.style.top = y + "px";

    if (distance > 0) {
      newWeight.style.background = "green";
      newWeight.style.border = "1px solid yellow";
      rightWeights.add(currentWeight);
    } else {
      newWeight.style.background = "blue";
      newWeight.style.border = "2px solid yellow";
      leftWeights.add(currentWeight);
    }

    newWeight.setAttribute("data-weight", currentWeight);
    newWeight.setAttribute("data-distance", distance);
    newWeight.innerText = `${currentWeight}kg`;
    seesaw.appendChild(newWeight);

    addWeightToList(currentWeight, newWeight, weightLog, distance);
    calculateAngle(distance);
    saveState();
  });

  let clearBtn = document.getElementById("clear-btn");
  clearBtn.onclick = function () {
    leftWeights.clear();
    rightWeights.clear();

    const placedWeights = document.querySelectorAll(".weight-object.placed");
    placedWeights.forEach((item) => item.remove());
    weightLog.innerHTML = "";

    updateWeightDisplays();
    document.getElementById("tilt-angle").innerText = "0";
    document.getElementById("seesaw").style.transform =
      "translateX(-50%) translateY(-50%) rotate(0deg)";
    localStorage.removeItem("state");
  };
}

function addWeightToList(weight, weightItem, weightLog, distance) {
  const weightLogItem = document.createElement("div");
  weightLogItem.classList.add("weight-log-item");

  //weight log
  let shape = document.createElement("div");
  shape.classList.add("weight-text");
  shape.innerText = `📦 ${weight}kg dropped on ${
    distance > 0 ? "Right" : "Left"
  } side at ${Math.abs(distance).toFixed(1)} from center`;

  updateWeightDisplays();

  //delete
  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function () {
    if (distance > 0) {
      rightWeights.delete(weight);
    } else {
      leftWeights.delete(weight);
    }
    weightItem.remove();
    weightLog.removeChild(weightLogItem);
    updateWeightDisplays();
    calculateAngle(distance);
    saveState();
  };
  weightLogItem.appendChild(shape);
  weightLogItem.appendChild(deleteBtn);
  weightLog.appendChild(weightLogItem);
  updateWeightDisplays();
}

function updateWeightDisplays() {
  let leftSum = 0;
  let rightSum = 0;

  for (let weight of leftWeights) {
    leftSum += weight;
  }
  for (let weight of rightWeights) {
    rightSum += weight;
  }

  document.getElementById("left-weight").innerText = leftSum;
  document.getElementById("right-weight").innerText = rightSum;
}

function calculateAngle() {
  let rightTorque = 0;
  let leftTorque = 0;

  const placedWeights = document.querySelectorAll(".weight-object.placed");
  placedWeights.forEach((pWeight) => {
    const weight = parseFloat(pWeight.dataset.weight);
    const distance = parseFloat(pWeight.dataset.distance);
    const torque = weight * distance;
    if (distance > 0) {
      rightTorque += torque;
    } else leftTorque += Math.abs(torque);
  });
  const torqueDiff = rightTorque - leftTorque;
  const angle = Math.max(-30, Math.min(30, torqueDiff / 10));
  document.getElementById("tilt-angle").innerText = angle.toFixed(1);
  document.getElementById(
    "seesaw"
  ).style.transform = `translateX(-50%) translateY(-50%) rotate(${angle}deg)`;
}

function saveState() {
  const placedWeights = Array.from(
    document.querySelectorAll(".weight-object.placed")
  ).map((pWeight) => ({
    weight: parseInt(pWeight.dataset.weight),
    distance: parseFloat(pWeight.dataset.distance).toFixed(1),
    left: pWeight.style.left,
    top: pWeight.style.top,
    color: pWeight.style.background,
    size: pWeight.style.width,
  }));

  const state = {
    leftWeights: Array.from(leftWeights),
    rightWeights: Array.from(rightWeights),
    placedWeights,
    weightLog: document.getElementById("weight-log").innerHTML,
    tiltAngle: document.getElementById("tilt-angle").innerText,
  };

  localStorage.setItem("state", JSON.stringify(state));
}

function loadSaveState() {
  const seesaw = document.getElementById("seesaw");
  const stateStr = localStorage.getItem("state");
  if (!stateStr) return;

  const state = JSON.parse(stateStr);
  const weightLog = document.getElementById("weight-log");

  leftWeights = new Set(state.leftWeights);
  rightWeights = new Set(state.rightWeights);

  state.placedWeights.forEach((data) => {
    const pWeight = document.createElement("div");
    pWeight.classList.add("weight-object", "placed");
    pWeight.style.left = data.left;
    pWeight.style.top = data.top;
    pWeight.style.background = data.color;
    pWeight.style.width = data.size;
    pWeight.style.height = data.size;
    pWeight.innerText = `${data.weight}kg`;
    pWeight.dataset.weight = data.weight;
    pWeight.dataset.distance = data.distance;
    seesaw.appendChild(pWeight);
  });

  weightLog.innerHTML = state.weightLog;
  document.getElementById("tilt-angle").innerText = state.tiltAngle;

  updateWeightDisplays();
  calculateAngle();
}
