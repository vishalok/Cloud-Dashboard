"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { fetchUsers } from "../services/api"

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
}) as any

export default function PlotlyChart() {

  const [data, setData] = useState<number[]>([])

  useEffect(() => {
    fetchUsers().then(users => {
      const chartData = users.map((_, i) => (i + 1) * 20)
      setData(chartData)
    })
  }, [])

  return (
    <Plot
      data={[
        {
          x: ["Jan", "Feb", "Mar", "Apr", "May"],
          y: data,
          type: "scatter",
          mode: "lines+markers",
        },
      ]}
      layout={{ title: "User Growth" }}
    />
  )
}