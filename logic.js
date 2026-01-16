// Dark Mode Toggle (FIXED)
const toggle = document.getElementById("darkToggle");
toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// Register Button
function registerEvent() {
  alert("Registration successful! (Demo Form)");
}

// Countdown Timer (FIXED & WORKING)
let time = {
  year: 0,
  month: 0,
  week: 2,
  day: 15,
  hour: 15,
  minute: 40,
  second: 18
};

function updateCountdown() {
  if (time.second > 0) time.second--;
  else {
    time.second = 59;
    if (time.minute > 0) time.minute--;
    else {
      time.minute = 59;
      if (time.hour > 0) time.hour--;
      else {
        time.hour = 23;
        if (time.day > 0) time.day--;
        else {
          time.day = 6;
          if (time.week > 0) time.week--;
        }
      }
    }
  }

  document.querySelector(".year").firstChild.textContent = time.year;
  document.querySelector(".month").firstChild.textContent = time.month;
  document.querySelector(".week").firstChild.textContent = time.week;
  document.querySelector(".day").firstChild.textContent = time.day;
  document.querySelector(".hour").firstChild.textContent = time.hour;
  document.querySelector(".minute").firstChild.textContent = time.minute;
  document.querySelector(".second").firstChild.textContent = time.second;
}

setInterval(updateCountdown, 1000);
