"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

// --- SAMPLE DATA ---
const noiseData = [
  { id: 1, date: "2026-01-28", time: "08:12 AM", classification: "Traffic", decibels: 72 },
  { id: 2, date: "2026-01-28", time: "09:45 AM", classification: "Construction", decibels: 89 },
  { id: 3, date: "2026-01-28", time: "11:30 AM", classification: "Music", decibels: 65 },
  { id: 4, date: "2026-01-28", time: "01:15 PM", classification: "Traffic", decibels: 70 },
  { id: 5, date: "2026-01-29", time: "07:00 AM", classification: "Animal", decibels: 58 },
  { id: 6, date: "2026-01-29", time: "10:20 AM", classification: "Construction", decibels: 91 },
  { id: 7, date: "2026-01-29", time: "02:40 PM", classification: "Machinery", decibels: 82 },
  { id: 8, date: "2026-01-30", time: "06:50 AM", classification: "Traffic", decibels: 68 },
  { id: 9, date: "2026-01-30", time: "12:00 PM", classification: "Music", decibels: 74 },
  { id: 10, date: "2026-01-30", time: "05:30 PM", classification: "Animal", decibels: 55 },
  { id: 11, date: "2026-01-31", time: "08:00 AM", classification: "Construction", decibels: 87 },
  { id: 12, date: "2026-01-31", time: "03:10 PM", classification: "Machinery", decibels: 79 },
  { id: 13, date: "2026-01-31", time: "07:45 PM", classification: "Music", decibels: 71 },
  { id: 14, date: "2026-02-01", time: "07:15 AM", classification: "Traffic", decibels: 66 },
  { id: 15, date: "2026-02-01", time: "11:00 AM", classification: "Construction", decibels: 93 },
];

const monthlyData = [
  { month: "Aug", Traffic: 320, Construction: 210, Music: 180, Animal: 95, Machinery: 150 },
  { month: "Sep", Traffic: 280, Construction: 190, Music: 200, Animal: 110, Machinery: 140 },
  { month: "Oct", Traffic: 350, Construction: 250, Music: 160, Animal: 80, Machinery: 170 },
  { month: "Nov", Traffic: 300, Construction: 180, Music: 220, Animal: 100, Machinery: 130 },
  { month: "Dec", Traffic: 260, Construction: 140, Music: 250, Animal: 120, Machinery: 110 },
  { month: "Jan", Traffic: 340, Construction: 230, Music: 190, Animal: 105, Machinery: 160 },
];

// different color for differentt things
const classificationColors: Record<string, string> = {
  Traffic: "bg-blue-500",
  Construction: "bg-red-500",
  Music: "bg-purple-500",
  Animal: "bg-green-500",
  Machinery: "bg-yellow-500",
};

const chartColors: Record<string, string> = {
  Traffic: "#3b82f6",
  Construction: "#ef4444",
  Music: "#a855f7",
  Animal: "#22c55e",
  Machinery: "#eab308",
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<"table" | "graphs">("table");
  const [filterClass, setFilterClass] = useState("All");

  const classifications = ["All", "Traffic", "Construction", "Music", "Animal", "Machinery"];

  const filteredData =
    filterClass === "All" ? noiseData : noiseData.filter((d) => d.classification === filterClass);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <span className="text-lg">🔊</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Noisy Capstone</h1>
              <p className="text-xs text-gray-500">Noise Monitoring System — Admin Panel</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Last updated</p>
            <p className="text-sm text-gray-300">Feb 1, 2026 · 11:00 AM</p>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-6xl mx-auto px-6 pt-6">
        <div className="flex gap-1 bg-gray-900 rounded-lg p-1 w-fit">
          <button
            onClick={() => setActiveTab("table")}
            className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${
              activeTab === "table"
                ? "bg-cyan-600 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📋 Data Table
          </button>
          <button
            onClick={() => setActiveTab("graphs")}
            className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${
              activeTab === "graphs"
                ? "bg-cyan-600 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📊 Graphs
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* ===================== TABLE TAB ===================== */}
        {activeTab === "table" && (
          <div>
            {/* Filter Bar */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="text-sm text-gray-500">Filter by:</span>
              {classifications.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilterClass(c)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    filterClass === c
                      ? "bg-cyan-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6 sm:grid-cols-4">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Total Events</p>
                <p className="text-2xl font-bold text-white mt-1">{filteredData.length}</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Avg Decibels</p>
                <p className="text-2xl font-bold text-cyan-400 mt-1">
                  {Math.round(filteredData.reduce((a, b) => a + b.decibels, 0) / filteredData.length)}
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Max Decibels</p>
                <p className="text-2xl font-bold text-red-400 mt-1">
                  {Math.max(...filteredData.map((d) => d.decibels))}
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Min Decibels</p>
                <p className="text-2xl font-bold text-green-400 mt-1">
                  {Math.min(...filteredData.map((d) => d.decibels))}
                </p>
              </div>
            </div>

            {/* Table */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-500 uppercase text-xs tracking-wider">
                    <th className="text-left px-5 py-3">#</th>
                    <th className="text-left px-5 py-3">Date</th>
                    <th className="text-left px-5 py-3">Time</th>
                    <th className="text-left px-5 py-3">Classification</th>
                    <th className="text-left px-5 py-3">Decibels</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((row, index) => (
                    <tr
                      key={row.id}
                      className="border-b border-gray-800 last:border-0 hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-5 py-3 text-gray-600">{index + 1}</td>
                      <td className="px-5 py-3 text-gray-300">{row.date}</td>
                      <td className="px-5 py-3 text-gray-300">{row.time}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`${classificationColors[row.classification]} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                        >
                          {row.classification}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-gray-300 font-semibold">{row.decibels}</span>
                          <div className="w-24 bg-gray-800 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${(row.decibels / 100) * 100}%`,
                                background: row.decibels >= 85 ? "#ef4444" : row.decibels >= 70 ? "#eab308" : "#22c55e",
                              }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================== GRAPHS TAB ===================== */}
        {activeTab === "graphs" && (
          <div className="space-y-8">
            {/* Line Chart - Monthly Trends */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-1">Monthly Noise Trends</h2>
              <p className="text-xs text-gray-500 mb-5">Total noise events per classification over the last 6 months</p>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                  <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "8px", color: "#fff" }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "12px" }} />
                  {Object.keys(chartColors).map((key) => (
                    <Line
                      key={key}
                      type="monotone"
                      dataKey={key}
                      stroke={chartColors[key]}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart - Monthly Comparison */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-1">Monthly Comparison</h2>
              <p className="text-xs text-gray-500 mb-5">Side-by-side breakdown of noise classifications per month</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                  <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "8px", color: "#fff" }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "12px" }} />
                  {Object.keys(chartColors).map((key) => (
                    <Bar key={key} dataKey={key} fill={chartColors[key]} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}