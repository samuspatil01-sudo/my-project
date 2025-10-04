<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Room Selection with Calendar</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f0f2f5;
      padding: 20px;
    }

    h1 {
      text-align: center;
    }

    .room-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }

    .room-card {
      background: #fff;
      padding: 20px;
      border-radius: 10px;
      border: 2px solid #ccc;
      transition: 0.3s;
      cursor: pointer;
      position: relative;
    }

    .room-card:hover {
      border-color: #007bff;
    }

    .room-type {
      font-weight: bold;
      margin-bottom: 10px;
    }

    .room-available {
      color: green;
      font-weight: bold;
    }

    .room-unavailable {
      color: red;
      font-weight: bold;
    }

    .hidden {
      display: none;
    }

    .selected {
      background-color: #007bff;
      color: white;
      border-color: #0056b3;
    }

    /* Calendar popup */
    .calendar-popup {
      position: absolute;
      top: 100%;
      left: 0;
      z-index: 999;
      background: white;
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 5px;
      margin-top: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    .calendar {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 5px;
      text-align: center;
    }

    .calendar div {
      padding: 8px;
      border-radius: 4px;
    }

    .calendar .available {
      background-color: #28a745;
      color: white;
      cursor: pointer;
    }

    .calendar .unavailable {
      background-color: #ccc;
      color: #666;
    }

    .calendar .day-name {
      font-weight: bold;
      background: #f0f0f0;
    }
  </style>
</head>
<body>

<h1>Choose Your Room</h1>

<div class="room-grid" id="roomGrid">
  <!-- Room cards will load here -->
</div>

<script>
  const rooms = [
    {
      type: "Normal Room",
      name: "Room 101",
      available: true,
      availableDates: ["2025-09-27", "2025-09-29", "2025-10-01"]
    },
    {
      type: "Normal Room",
      name: "Room 102",
      available: false,
      availableDates: []
    },
    {
      type: "Luxury Room",
      name: "Room 201",
      available: true,
      availableDates: ["2025-09-28", "2025-09-30", "2025-10-02"]
    },
    {
      type: "Luxury Room",
      name: "Room 202",
      available: false,
      availableDates: []
    }
  ];

  const roomGrid = document.getElementById("roomGrid");

  function formatDate(date) {
    return date.toISOString().split('T')[0];
  }

  function createCalendar(dates) {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay(); // 0 (Sun) - 6 (Sat)

    const calendar = document.createElement("div");
    calendar.className = "calendar";

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(d => {
      const dayName = document.createElement("div");
      dayName.className = "day-name";
      dayName.textContent = d;
      calendar.appendChild(dayName);
    });

    // Fill empty days
    for (let i = 0; i < startDay; i++) {
      const empty = document.createElement("div");
      calendar.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement("div");
      const thisDate = new Date(year, month, day);
      const formatted = formatDate(thisDate);

      if (dates.includes(formatted)) {
        cell.className = "available";
        cell.textContent = day;
        cell.title = "Available";
      } else {
        cell.className = "unavailable";
        cell.textContent = day;
      }

      calendar.appendChild(cell);
    }

    return calendar;
  }

  rooms.forEach(room => {
    const card = document.createElement("div");
    card.className = "room-card";
    card.innerHTML = `
      <div class="room-type">${room.type}</div>
      <div class="room-name">${room.name}</div>
      <div class="${room.available ? 'room-available' : 'room-unavailable'}">
        ${room.available ? 'Available' : 'Unavailable'}
      </div>
    `;

    if (room.available) {
      card.addEventListener("click", () => {
        // Remove any open calendars
        document.querySelectorAll(".calendar-popup").forEach(p => p.remove());

        // Highlight selected
        document.querySelectorAll(".room-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");

        const popup = document.createElement("div");
        popup.className = "calendar-popup";

        const calendar = createCalendar(room.availableDates);
        popup.appendChild(calendar);
        card.appendChild(popup);
      });
    } else {
      card.style.opacity = 0.6;
      card.style.cursor = "not-allowed";
    }

    roomGrid.appendChild(card);
  });
</script>

</body>
</html>