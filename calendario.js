const monthNames = [
    "Enero","Febrero","Marzo","Abril","Mayo","Junio",
    "Julio","Augosto","Septiembre","Octubre","Noviembre","Diciembre"
];

let currentDate = new Date();

const calendarDays = document.querySelector(".calendar-days");
const monthPicker = document.getElementById("month-picker");
const yearEl = document.getElementById("year");
const monthList = document.getElementById("month-list");

/* ===== RENDER CALENDARIO ===== */
function renderCalendar() {
    calendarDays.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthPicker.innerText = monthNames[month];
    yearEl.innerText = year;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendarDays.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement("div");
        dayDiv.innerText = day;

        if (
            day === new Date().getDate() &&
            month === new Date().getMonth() &&
            year === new Date().getFullYear()
        ) {
            dayDiv.classList.add("current-date");
        }

        calendarDays.appendChild(dayDiv);
    }
}

/* ===== CAMBIO DE AÑO ===== */
document.getElementById("pre-year").onclick = () => {
    currentDate.setFullYear(currentDate.getFullYear() - 1);
    renderCalendar();
};

document.getElementById("next-year").onclick = () => {
    currentDate.setFullYear(currentDate.getFullYear() + 1);
    renderCalendar();
};

/* ===== DESPLEGAR MESES ===== */
monthPicker.onclick = (e) => {
    e.stopPropagation();               // evita cierre inmediato
    monthList.classList.toggle("hiding");
};

/* ===== LISTA DE MESES ===== */
monthList.innerHTML = "";
monthNames.forEach((month, index) => {
    const div = document.createElement("div");
    div.innerText = month;

    div.onclick = () => {
        currentDate.setMonth(index);
        monthList.classList.add("hiding");
        renderCalendar();
    };

    monthList.appendChild(div);
});

/* ===== CERRAR AL HACER CLICK FUERA ===== */
document.addEventListener("click", () => {
    monthList.classList.add("hiding");
});

/* ===== RELOJ (SI EXISTE EN HTML) ===== */
function updateTime() {
    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");

    if (!timeEl || !dateEl) return;

    const now = new Date();
    timeEl.innerText = now.toLocaleTimeString();
    dateEl.innerText = now.toDateString();
}

setInterval(updateTime, 1000);

/* ===== INIT ===== */
monthList.classList.add("hiding");
renderCalendar();
updateTime();
