"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { fetchChartData } from "../services/api"

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false })

export default function LiveChart() {
  const [times, setTimes] = useState<string[]>([])
  const [values, setValues] = useState<number[]>([])

  useEffect(() => {
    const interval = setInterval(async () => {
      const data = await fetchChartData()

      setTimes(prev => [...prev.slice(-10), data.time])
      setValues(prev => [...prev.slice(-10), data.value])
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="font-bold mb-3">Live Data Chart</h2>

      <Plot
        data={[
          {
            x: times,
            y: values,
            type: "scatter",
            mode: "lines+markers",
          },
        ]}
        layout={{
          width: 600,
          height: 400,
          title: { text: "Real-Time Data" }
        }}
      />
    </div>
  )
}