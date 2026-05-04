const monthSelect = document.getElementById("month-select");
const yearSelect = document.getElementById("year-select");
const calendarBody = document.getElementById("calendar-body");

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// 1. Populate Dropdowns
months.forEach((m, i) => monthSelect.add(new Option(m, i)));
for (let i = 2020; i <= 2030; i++) yearSelect.add(new Option(i, i));

function renderCalendar() {
  const month = parseInt(monthSelect.value);
  const year = parseInt(yearSelect.value);
  
  calendarBody.innerHTML = ""; // Clear old days
  
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let date = 1;
  for (let i = 0; i < 6; i++) { // Max 6 rows
    let row = document.createElement("tr");
    for (let j = 0; j < 7; j++) {
      let cell = document.createElement("td");
      if (i === 0 && j < firstDay) {
        cell.innerText = "";
      } else if (date > daysInMonth) {
        break;
      } else {
        cell.innerText = date;
        date++;
      }
      row.appendChild(cell);
    }
    calendarBody.appendChild(row);
  }
}

// 2. Add Event Listeners
[monthSelect, yearSelect].forEach(el => el.addEventListener("change", renderCalendar));

// 3. Initial Load
const today = new Date();
monthSelect.value = today.getMonth();
yearSelect.value = today.getFullYear();
renderCalendar();
