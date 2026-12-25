import "./style.css";
import Chart from "chart.js/auto";
new Chart(document.querySelector('#my-canvas'), {
    type: "bar",
    data: {
        labels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
        datasets: [
            { label: 'آماره دو ماه سیستم', data: [90, 130, 170, 190, 210, 250] }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true }
        }
    }
})
new Chart(document.querySelector('#my-canvas-2'), {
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
            y: { beginAtZero: true }
        }
    }
})
const chart = new Chart(document.querySelector('#my-canvas-3'), {
    type: "doughnut",
    data: {
        labels: ['موبایل', 'لپ‌تاپ', 'لوازم جانبی', 'تبلت'],
        datasets: [
            { label: 'سهم فروش', data: [40, 30, 20, 10], backgroundColor: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626'] }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "94%",
        plugins: {
            title: { display: true, text: "سهم فروش" },
            legend: { position: "right" }
        }
    }
})
chart.destroy();
const addProduct = document.querySelector('#addProduct');
const removeProduct = document.querySelector('#removeProduct');
const rebuildChart = document.querySelector('#rebuildChart')
const chart_updateing = new Chart(document.querySelector('#my-canvas-3'), {
    type: "doughnut",
    data: {
        labels: ['موبایل', 'لپ‌تاپ', 'لوازم جانبی', 'تبلت'],
        datasets: [
            { label: 'سهم فروش', data: [40, 30, 20, 10], backgroundColor: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#eb25d4'] }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "94%",
        plugins: {
            title: { display: true, text: "سهم فروش" },
            legend: { position: "right" }
        }
    }
});
addProduct.addEventListener('click', () => {
    // chart_updateing.data.labels[2] = "هنسفری";
    chart_updateing.data.labels.push("رایانه"); chart_updateing.data.datasets[0].data.push(5);
    chart_updateing.update();
})
removeProduct.addEventListener('click', () => {
    if (chart_updateing.data.labels.length >= 1) {
        chart_updateing.data.labels.pop();
        chart_updateing.data.datasets[0].data.pop();
        chart_updateing.update();
    }
})
rebuildChart.addEventListener('click', () => {
    chart_updateing.update();
})
