import PlotlyChart from "../components/PlotlyChart"
import D3Chart from "../components/D3Chart"
import NetworkGraph from "../components/NetworkGraph"
import DataTable from "../components/DataTable"
import LiveChart from "../components/LiveChart"

export default function Page() {
  return (
    <main className="p-8 space-y-10">
      <h1 className="text-3xl font-bold">Cloud Dashboard</h1>

      <LiveChart />
      <PlotlyChart />
      <D3Chart />
      <NetworkGraph />
      <DataTable />
    </main>
  )
}