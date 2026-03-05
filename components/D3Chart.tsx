"use client"

import * as d3 from "d3"
import { useEffect } from "react"
import { fetchUsers } from "../services/api"

export default function D3Chart() {

  useEffect(() => {

    fetchUsers().then(users => {

      const data = users.map((_, i) => (i + 1) * 10)

      const svg = d3
        .select("#d3chart")
        .append("svg")
        .attr("width", 400)
        .attr("height", 200)

      svg.selectAll("rect")
        .data(data)
        .enter()
        .append("rect")
        .attr("x", (_, i) => i * 40)
        .attr("y", d => 200 - d)
        .attr("width", 30)
        .attr("height", d => d)

    })

  }, [])

  return <div id="d3chart"></div>
}