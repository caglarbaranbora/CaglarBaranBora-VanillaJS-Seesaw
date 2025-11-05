let nextWeight;
let leftWeights = Set();
let rightWeights = Set();

document.addEventListener("DOMContentLoaded", function () {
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
  const weightObject = document.getElementById("weight-object");
  const weightPreview = document.getElementById("weight-preview");
  const weightItems = document.getElementById("weight-log");

  //see weight preview
  seesawTop.addEventListener("mousemove", function (e) {
    const rect = seesaw.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    weightObject.style.left = x + "px";
    weightObject.style.top = y + "px";
    weightPreview.innerText = nextWeight;
    weightObject.classList.add("visible");
  });

  //remove weight preview
  seesawTop.addEventListener("mouseleave", function () {
    weightPreview.classList.remove("visible");
  });

  //add weight
  seesawTop.addEventListener("click", function (e) {
    e.stopPropagation();
    const rect = seesaw.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const seesawCenter = rect.width / 2;
    const distance = x - seesawCenter;

    const currentWeight = nextWeight;
    nextWeight = generateWeight();
    document.getElementById("next-weight").innerText = `${nextWeight}kg`;

    const newWeight = document.createElement("div");
    newWeight.classList.add("weight-object", "visible", "placed");
    newWeight.style.left = x + "px";
    newWeight.style.top = y + "px";
    if (distance > 0) {
      newWeight.style.background = "green";
    } else newWeight.style.background = "blue";

    newWeight.setAttribute("data-weight", currentWeight);
    newWeight.setAttribute("data-distance", distance);
    newWeight.innerText = currentWeight;
    seesaw.appendChild(newWeight);

    addWeightToList(currentWeight, newWeight, weightItems);
    calculateAngle(newWeight);
  });
}

function addWeightToList(weight, weightItem, weightItems) {
  weightItem = document.createElement("div");
  weightItem.classList.add("weight-log-item");

  let shape = document.createElement("div");
  shape.classList.add("weight-text");
  shape.innerText = `${weight}kg`;

  let leftWeight = document.getElementById("left-weight");
  let rightWeight = document.getElementById("right-weight");
  let leftSum = 0;
  let rightSum = 0;
  for (var weights of leftWeights) {
    leftSum += weights;
    leftWeight.innerText = leftSum;
  }
  for (var weights of rightWeights) {
    rightSumSum += weights;
    rightWeight.innerText = rightSum;
  }

  let clearBtn = document.getElementById("clear-btn");
  clearBtn.onclick = function () {
    weightItems.removeChild(weightItem);
    weightItems.remove();
  };
  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function () {
    weightItems.removeChild(weightItem);
  };

  weightItem.appendChild(shape);
  weightItem.appendChild(deleteBtn);
  weightItems.appendChild(weightItem);
}

function calculateAngle(weight) {
  const rect = seesaw.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const seesawCenter = rect.width / 2;
  const distance = x - seesawCenter;
  const rightTorque = seesawCenter * weight;
  const leftTorque = seesawCenter * weight;
  console.log("weight", weight);
  console.log("left torque", leftTorque);
  console.log("left torque", rightTorque);
  console.log("left torque", seesawCenter);
  const angle = Math.max(-30, Math.min(30, (rightTorque - leftTorque) / 10));
  document.getElementById("tilt-angle").innerText = angle;
  console.log("angle", angle);
}
