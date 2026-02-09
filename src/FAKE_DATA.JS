// ================== LINE CHART DATA ========================

export const lineChartData = {
    labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ],

    datasets: [
        {
            label: "Steps by Pedro",
            data: [3000, 5000, 4500, 6000, 8000, 7000, 9000],
            borderColor: "rgb(75, 192, 192)",
        },

         {
            label: "Steps by Pedro's Girlfriend",
            data: [3000, 5000, 5500, 8000, 1200, 11000, 15000],
            borderColor: "red",
        },
    ],
};







// ================== BAR CHART DATA ========================

export const barChartData = {
    labels: ["Rent", "Groceries", "Utilities", "Entertainment", "Transportation"],
    datasets: [
        {
            label: "Expenses",
            data: [1200, 300, 150, 180, 100],
            backgroundColor: ["rgba(255, 99, 132, 0.2)"],
            borderColor: ["rgba(54, 162, 235, 1)"],
            borderWidth: 1,
        },

        {
            label: "Budget of Expenses",
            data: [1500, 500, 200, 200, 150],
            backgroundColor: "white",
            borderColor: "red",
            borderWidth: 1,
        },
    ],
};




// ================== PIE CHART DATA ========================

export const pieChartData = {
    labels: ["Facebook", "Instagram", "Twitter", "Youtube", "LinkedIn"],
    datasets: [
        {
            label: "Time Spent",
            data: [120, 60, 30, 90, 45],
            backgroundColor:[
                "rgba(255, 99, 132, 0.9)",
                "rgba(54, 162, 235, 0.9)",
                "rgba(255, 206, 86, 0.9)",
                "rgba(75, 192, 192, 0.9)",
                "rgba(153, 102, 255, 0.9)",
            ],
            hoverOffset: 4,
        },
    ],
};

export const pieChartDataTwo = { 
    labels: ["ICU", "CIPD", "Emergency"],
    datasets: [
        {
            label: "Patients In Daily Data",
            data: [300, 100, 50],
            backgroundColor:[
                "rgba(11, 159, 70, 0.9)",
                "rgba(9, 118, 190, 0.9)",
                "rgba(191, 20, 20, 0.9)",
            ],
            hoverOffset: 4,
        },
    ],
};