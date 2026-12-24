import "./style.css";
import Chart from "chart.js/auto";
const canvas = document.querySelector("#my-canvas");
new Chart(canvas,{
    type:"bar",
    data:{
        labels:['شهریور','بهمن'],
        datasets:[
            {label:'فروش در دو ماه', data:[100000000,1000000000]},
        ]
    },
    options:{
        responsive:true,
        maintainAspectRatio:false,
        scales:{
            y:{
                beginAtZero:true
            }
        }
    }
})