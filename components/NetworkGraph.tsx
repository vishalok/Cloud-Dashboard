"use client"

import cytoscape from "cytoscape"
import { useEffect } from "react"
import { fetchUsers } from "../services/api"

export default function NetworkGraph() {

  useEffect(() => {

    fetchUsers().then(users => {

      const elements = users.slice(0,5).map(user => ({
        data: { id: user.name }
      }))

      cytoscape({
        container: document.getElementById("cy"),
        elements,
        style: [
          {
            selector: "node",
            style: {
              label: "data(id)",
              "background-color": "#0070f3"
            }
          }
        ]
      })

    })

  }, [])

  return <div id="cy" style={{ height: "400px" }}></div>
}