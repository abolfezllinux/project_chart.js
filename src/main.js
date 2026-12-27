import "./style.css";
import Chart from "chart.js/auto";
let bar = new Chart(document.querySelector('#my-canvas'), {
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
bar.destroy()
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
            { label: 'سهم فروش', data: [40, 30, 20, 10], borderRadius: 7, backgroundColor: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#eb25d4'] }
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
bar = new Chart(document.querySelector('#my-canvas'), {
    type: "bar",
    data: {
        labels: [],
        datasets: [{ label: "", data: [], borderRadius: 7, borderSkipped: false, backgroundColor: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#eb25d4'] }],
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        // cutout:"94%"
    }
})
const benel = document.querySelector("benel-error");
const canvasApi = document.querySelector('#my-caveasApi');
const servise = async () => {
    try {
        const url = new URL("https://dummyjson.com/products")
        const parmas = new URLSearchParams();
        parmas.append("limit", "6");
        parmas.append("select", "title");
        parmas.append("select", "price")
        url.search = parmas.toString();
        const responsive = await fetch(url);
        if (!responsive.ok) {
            throw new Error(`error code : ${responsive.status}`);
        }
        const data = await responsive.json();
        bar.data.labels = data.products.map(array => array.title);
        bar.data.datasets[0].data = data.products.map(array => array.price);
        bar.update();
    } catch (error) {
        benel.textContent = `${error}`
        console.log(error);
    }
}
servise()