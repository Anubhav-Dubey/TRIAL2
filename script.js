const moistureSlider = document.getElementById("moistureSlider");
const moistureValue = document.getElementById("moistureValue");
const log = document.getElementById("log");
const startStopBtn = document.getElementById("startStopBtn");
const waterAnimation = document.getElementById("waterAnimation");
const themeToggle = document.getElementById("themeToggle");

let watering = false;
let chartCtx = document.getElementById("moistureChart").getContext("2d");

let chart = new Chart(chartCtx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "Soil Moisture (%)",
      data: [],
      borderColor: "#3498db",
      fill: true,
      backgroundColor: "rgba(52,152,219,0.2)",
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    animation: { duration: 800 },
    scales: {
      y: { min: 0, max: 100 }
    }
  }
});

function addLog(message) {
  let li = document.createElement("li");
  li.textContent = message;
  log.prepend(li);
}

moistureSlider.addEventListener("input", () => {
  let val = moistureSlider.value;
  moistureValue.textContent = val + "%";
  chart.data.labels.push(new Date().toLocaleTimeString());
  chart.data.datasets[0].data.push(val);
  if (chart.data.labels.length > 15) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.update();
});

startStopBtn.addEventListener("click", () => {
  watering = !watering;
  if (watering) {
    startStopBtn.textContent = "⛔ Stop Watering";
    waterAnimation.style.display = "block";
    addLog("💧 Watering started at " + new Date().toLocaleTimeString());
  } else {
    startStopBtn.textContent = "💧 Start Watering";
    waterAnimation.style.display = "none";
    addLog("🛑 Watering stopped at " + new Date().toLocaleTimeString());
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
