"use client"

import { Bar, Line } from "react-chartjs-2"
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    type ChartOptions,
} from "chart.js"

// Registrar los componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend)

interface ChartData {
    [key: string]: any
}

interface BarChartProps {
    data: ChartData[]
    categories?: string[]
    index?: string
    colors?: string[]
    valueFormatter?: (value: number) => string
    stack?: boolean
}

interface LineChartProps {
    data: ChartData[]
    categories: string[]
    index: string
    colors?: string[]
    valueFormatter?: (value: number) => string
    yAxisWidth?: number
}

export function BarChart({
                             data,
                             categories = ["total"],
                             index = "name",
                             colors = ["#4f46e5"],
                             valueFormatter = (value: number) => `${value}`,
                             stack = false,
                         }: BarChartProps) {
    const labels = data.map((item) => item[index])

    const datasets = categories.map((category, i) => ({
        label: category.charAt(0).toUpperCase() + category.slice(1),
        data: data.map((item) => item[category]),
        backgroundColor: colors[i % colors.length],
        stack: stack ? "stack" : undefined,
    }))

    const chartData = {
        labels,
        datasets,
    }

    const options: ChartOptions<"bar"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top" as const,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.dataset.label}: ${valueFormatter(context.parsed.y)}`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    }

    return <Bar data={chartData} options={options} />
}

export function LineChart({
                              data,
                              categories,
                              index,
                              colors = ["#4f46e5", "#ef4444", "#10b981"],
                              valueFormatter = (value: number) => `${value}`,
                              yAxisWidth = 40,
                          }: LineChartProps) {
    const labels = data.map((item) => item[index])

    const datasets = categories.map((category, i) => ({
        label: category.charAt(0).toUpperCase() + category.slice(1),
        data: data.map((item) => item[category]),
        borderColor: colors[i % colors.length],
        backgroundColor: colors[i % colors.length] + "20",
        tension: 0.3,
        fill: false,
    }))

    const chartData = {
        labels,
        datasets,
    }

    const options: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top" as const,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.dataset.label}: ${valueFormatter(context.parsed.y)}`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (value) => valueFormatter(value as number),
                },
            },
        },
    }

    return <Line data={chartData} options={options} />
}
