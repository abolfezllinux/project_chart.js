import "./style.css";
import Chart from "chart.js/auto";
const canvas = document.querySelector('#my-canvas');
new Chart(canvas, {
    type: "bar",
    data: {
        labels: ['شهریور', 'بهمن'],
        datasets: [
            { label: 'آماره دو ماه سیستم', data: [1000000000, 10000000000] }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
})
const canvas_2 = document.querySelector('#my-canvas-2')
new Chart(canvas_2, {
    type: 'line',
    data: {
        labels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
        datasets: [
            { label: "فروش پارسال", data: [90, 130, 170, 190, 210, 250], borderColor: "#2563eb", backgroundColor: "#2563eb", tension: 0.6, fill: false },
            { label: "فروش امسال", data: [120, 180, 150, 220, 280, 320], borderColor: "#eb2525", backgroundColor: "#eb2525", tension: 0.6, fill: false }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
})