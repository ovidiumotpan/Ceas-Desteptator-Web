const clock = document.getElementById("clock");
const alarmTime = document.getElementById("alarm-time");
const setAlarm = document.getElementById("set-alarm");
const statusText = document.getElementById("status");
const alarmSound = document.getElementById("alarm-sound");

let alarmSetTime = null;

function updateClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const s = now.getSeconds().toString().padStart(2, "0");
  clock.textContent = `${h}:${m}:${s}`;

  if (alarmSetTime && `${h}:${m}` === alarmSetTime) {
    alarmSound.play();
    statusText.textContent = "🔔 Alarma sună!";
  }
}

setInterval(updateClock, 1000);

setAlarm.addEventListener("click", () => {
  alarmSetTime = alarmTime.value;
  statusText.textContent = `Alarma setată la ${alarmSetTime}`;
});
