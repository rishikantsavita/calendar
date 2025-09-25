document.addEventListener('DOMContentLoaded', function() {
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const monthYear = document.getElementById('monthYear');
    const datesContainer = document.getElementById('dates');

    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();

    renderCalendar(currentMonth, currentYear);

    function renderCalendar(month, year) {
        // Clear previous dates
        datesContainer.innerHTML = '';

        // Set month and year in the header
        monthYear.textContent = `${getMonthName(month)} ${year}`;

        // Get the number of days in the month and the first day of the month
        const firstDay = new Date(year, month).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Generate dates for the calendar
        for (let i = 0; i < firstDay; i++) {
            const dateDiv = document.createElement('div');
            dateDiv.classList.add('date');
            datesContainer.appendChild(dateDiv);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            const dateDiv = document.createElement('div');
            dateDiv.textContent = i;
            dateDiv.classList.add('date');
            if (i === new Date().getDate() && year === new Date().getFullYear() && month === new Date().getMonth()) {
                dateDiv.classList.add('active');
            }
            datesContainer.appendChild(dateDiv);
        }
    }

    function getMonthName(month) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return months[month];
    }

    prevMonthBtn.addEventListener('click', function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentMonth, currentYear);
    });

    nextMonthBtn.addEventListener('click', function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentMonth, currentYear);
    });
});
