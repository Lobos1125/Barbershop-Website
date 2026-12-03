// =========================
// File: js/calendar.js
// Dynamic Booking Calendar
// =========================
// ----- DOM Elements -----
// Grab every HTML element the script needs once, up front, by its id.
// (calendar grid, month label, prev/next buttons, time slot area, booking form fields, message box) 
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const selectedDateText = document.getElementById("selectedDateText");
const timeSlots = document.getElementById("timeSlots");
const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const customerService = document.getElementById("customerService");
const selectedTimeInput = document.getElementById("selectedTimeInput");
const bookingMessage = document.getElementById("bookingMessage");
// ----- Calendar State ----
// variables that change as the user interacts:
// currentMonth/currentYear = month being displayed, selectedDate = clicked day (or null),
// selectedTime = clicked time slot ("" if none)
const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;
let selectedTime = "";
// ----- Time Slot Data----------
// the shop's hours as lists of bookable times: one list for mon-fri, one for saturday. 
// sunday has no list because the shop is closed
const weekdaySlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
];
const saturdaySlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
];
// --- Booked Appts (sample data) ----
// example booked data for practice
// format: { "YYYY-MM-DD": ["time", "time"] }. lives in memory only, so it resets on page refresh.
const bookedAppointments = {
    "2026-02-28": ["10:00 AM", "2:00 PM"],
    "2026-03-29": [],
};
// ----- helper functions ----
// small reusable functions for names, date formatting, and open/closed checks.
const getMonthName = (monthIndex) {
const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
return monthNames[monthIndex];
};
const formatDataKey = (year, month, day) => {
    const safeMonth = String(month +1).padStart(2, "0");
    const safeDay = String(day).padStart(2, "0");
    return `${year}-${safeMonth}-${safeDay}`;
};
const formatReadableDate = (year, month, day) => {
    const date = new Date(year, month, day);
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year:"numeric",
    });
};
const isPastDate 
