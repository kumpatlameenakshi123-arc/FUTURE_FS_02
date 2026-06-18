"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
export default function Home() {
  const data = [
  { month: "Jan", leads: 30 },
  { month: "Feb", leads: 45 },
  { month: "Mar", leads: 60 },
  { month: "Apr", leads: 40 },
  { month: "May", leads: 75 },
  { month: "Jun", leads: 90 },
];
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex">

        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-slate-900 p-6">
          <h1 className="text-4xl font-bold text-cyan-400">
            ClientSphere CRM
          </h1>

          <ul className="mt-10 space-y-5 text-lg">
            <li>🏠 Dashboard</li>
            <li>👥 Leads</li>
            <li>📊 Analytics</li>
            <li>📅 Follow Ups</li>
            <li>⚙️ Settings</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">

          <h1 className="text-5xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Welcome back, Admin
          </p>

          {/* Search */}
          <input
            type="text"
            placeholder="Search leads..."
            className="mt-6 w-full p-3 rounded-lg bg-slate-800"
          />

          {/* KPI Cards */}
          <div className="grid grid-cols-4 gap-5 mt-8">

            <div className="bg-blue-600 p-5 rounded-xl">
              <h3>Total Leads</h3>
              <p className="text-4xl font-bold">238</p>
            </div>

            <div className="bg-green-600 p-5 rounded-xl">
              <h3>Clients</h3>
              <p className="text-4xl font-bold">76</p>
            </div>

            <div className="bg-purple-600 p-5 rounded-xl">
              <h3>Revenue</h3>
              <p className="text-4xl font-bold">$32K</p>
            </div>

            <div className="bg-orange-600 p-5 rounded-xl">
              <h3>Follow Ups</h3>
              <p className="text-4xl font-bold">21</p>
            </div>

          </div>

          {/* Recent Leads */}
          <div className="mt-10 bg-slate-900 p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-4">
              Recent Leads
            </h2>

            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-3">Name</th>
                  <th className="text-left p-3">Company</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-left p-3">Priority</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="p-3">Rahul Sharma</td>
                  <td className="p-3">TechNova</td>
                  <td className="p-3 text-green-400">Won</td>
                  <td className="p-3 text-red-400">High</td>
                </tr>

                <tr>
                  <td className="p-3">Priya Reddy</td>
                  <td className="p-3">SoftEdge</td>
                  <td className="p-3 text-yellow-400">Negotiation</td>
                  <td className="p-3 text-yellow-400">Medium</td>
                </tr>

                <tr>
                  <td className="p-3">Kiran Kumar</td>
                  <td className="p-3">CloudTech</td>
                  <td className="p-3 text-blue-400">Contacted</td>
                  <td className="p-3 text-green-400">Low</td>
                </tr>
              </tbody>
            </table>

          </div>
{/* Analytics Section */}
<div className="mt-10">
  <h2 className="text-2xl font-bold mb-4">
    Analytics Overview
  </h2>

  <div className="grid grid-cols-3 gap-5">

    <div className="bg-slate-900 p-5 rounded-xl">
      <h3 className="text-lg">📈 Conversion Rate</h3>
      <p className="text-4xl font-bold mt-3 text-green-400">
        68%
      </p>
    </div>

    <div className="bg-slate-900 p-5 rounded-xl">
      <h3 className="text-lg">📞 Calls Scheduled</h3>
      <p className="text-4xl font-bold mt-3 text-cyan-400">
        42
      </p>
    </div>

    <div className="bg-slate-900 p-5 rounded-xl">
      <h3 className="text-lg">🎯 Active Campaigns</h3>
      <p className="text-4xl font-bold mt-3 text-orange-400">
        9
      </p>
    </div>

  </div>
</div>
{/* Follow Up Tasks */}
<div className="mt-10 bg-slate-900 p-6 rounded-xl">

  <h2 className="text-2xl font-bold mb-4">
    Upcoming Follow Ups
  </h2>

  <ul className="space-y-3">

    <li className="bg-slate-800 p-3 rounded-lg">
      📞 Call TechNova - Tomorrow 10:00 AM
    </li>

    <li className="bg-slate-800 p-3 rounded-lg">
      📧 Email SoftEdge Proposal
    </li>

    <li className="bg-slate-800 p-3 rounded-lg">
      🤝 Meeting with CloudTech Team
    </li>

  </ul>

</div>
{/* Top Performing Leads */}
<div className="mt-10 bg-slate-900 p-6 rounded-xl">

  <h2 className="text-2xl font-bold mb-4">
    🏆 Top Performing Leads
  </h2>

  <div className="grid grid-cols-3 gap-4">

    <div className="bg-slate-800 p-4 rounded-lg">
      <h3 className="font-bold">TechNova</h3>
      <p className="text-green-400">Revenue: $12,000</p>
    </div>

    <div className="bg-slate-800 p-4 rounded-lg">
      <h3 className="font-bold">SoftEdge</h3>
      <p className="text-green-400">Revenue: $8,500</p>
    </div>

    <div className="bg-slate-800 p-4 rounded-lg">
      <h3 className="font-bold">CloudTech</h3>
      <p className="text-green-400">Revenue: $6,200</p>
    </div>

  </div>

</div>

{/* Notifications */}
<div className="mt-10 bg-slate-900 p-6 rounded-xl">

  <h2 className="text-2xl font-bold mb-4">
    🔔 Notifications
  </h2>

  <ul className="space-y-3">
    <li className="bg-slate-800 p-3 rounded-lg">
      New lead added successfully.
    </li>

    <li className="bg-slate-800 p-3 rounded-lg">
      Follow-up scheduled for TechNova.
    </li>

    <li className="bg-slate-800 p-3 rounded-lg">
      Monthly report generated.
    </li>
  </ul>

</div>
        </div>
      </div>
      <div className="mt-10 bg-slate-900 p-6 rounded-xl">
  <h2 className="text-2xl font-bold mb-6">
    📊 Lead Growth Analytics
  </h2>

  <div style={{ width: "100%", height: 300 }}>
    <ResponsiveContainer>
      <BarChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="leads" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>
    </main>
  );
}


