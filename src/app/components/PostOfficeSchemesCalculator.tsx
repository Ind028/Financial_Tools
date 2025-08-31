"use client";
import React, { useState, useRef, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, ComposedChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Line } from "recharts";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

type SchemeResult = {
  scheme: string;
  principal: number;
  rate: number;
  years: number;
  maturity: number;
};
const schemes = [
  { name: "Post Office Monthly Income Scheme", rate: 7.4, min: 1000, max: 900000 },
  { name: "Post Office Time Deposit (5 Years)", rate: 7.5, min: 1000, max: Infinity },
  { name: "Senior Citizen Savings Scheme", rate: 8.2, min: 1000, max: 3000000 },
  { name: "National Savings Certificate (NSC)", rate: 7.7, min: 100, max: Infinity },
  { name: "Kisan Vikas Patra", rate: 7.5, min: 1000, max: Infinity },
];

function calculateMaturity(principal: number, rate: number, years: number) {
  // Compound annually
  return principal * Math.pow(1 + rate / 100, years);
}

export default function PostOfficeSchemesCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [years, setYears] = useState(5);
  const [selectedScheme, setSelectedScheme] = useState(schemes[0].name);
  const [result, setResult] = useState<SchemeResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const scheme = schemes.find(s => s.name === selectedScheme);
    if (!scheme) {
      setResult(null);
      setError("Please select a valid scheme.");
      return;
    }
    if (principal < scheme.min || principal > scheme.max) {
      setResult(null);
      setError(`Principal must be between ₹${scheme.min.toLocaleString()} and ${scheme.max === Infinity ? 'No Limit' : '₹' + scheme.max.toLocaleString()}`);
      return;
    }
    if (years <= 0 || years > 20) {
      setResult(null);
      setError("Years must be between 1 and 20.");
      return;
    }
    const maturity = calculateMaturity(principal, scheme.rate, years);
    setResult({ scheme: scheme.name, principal, rate: scheme.rate, years, maturity });
    setError("");
  }, [principal, years, selectedScheme]);
  const csvRef = useRef<HTMLAnchorElement>(null);

  // Pie chart data: principal vs interest earned
  const pieData = result
    ? [
        { name: "Principal", value: result.principal },
        { name: "Interest Earned", value: Math.max(result.maturity - result.principal, 0) },
      ]
    : [];

  // Histogram (bar chart) data: yearly balances and interest
  const barData = result
    ? Array.from({ length: result.years + 1 }, (_, i) => {
        const totalBalance = calculateMaturity(result.principal, result.rate, i);
        const prevBalance = i === 0 ? result.principal : calculateMaturity(result.principal, result.rate, i - 1);
        const interestEarned = i === 0 ? 0 : totalBalance - prevBalance;
        const principalPortion = i === 0 ? result.principal : prevBalance;
        return {
          year: `Year ${i}`,
          balance: totalBalance,
          principalBalance: principalPortion,
          interest: interestEarned,
        };
      })
    : [];


  const handleDownloadCSV = () => {
    if (!result) return;
    const header = "Scheme,Principal,Rate (%),Years,Maturity\n";
    const row = `${result.scheme},${result.principal},${result.rate},${result.years},${result.maturity.toFixed(2)}`;
    const csv = header + row;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "post-office-scheme.csv";
      csvRef.current.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-12 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Post Office Schemes Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100">
              Compare returns from popular post office investment schemes
            </p>
          </div>
        </div>
      </header>

      <main className="relative -mt-8 z-10">
        <div className="max-w-7xl mx-auto p-6">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left: Input Form */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <label className="block font-medium mb-1">Scheme</label>
                  <select value={selectedScheme} onChange={e => setSelectedScheme(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500">
                    {schemes.map(s => (
                      <option key={s.name} value={s.name}>{s.name} ({s.rate}%)</option>
                    ))}
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block font-medium mb-1">Principal (₹)</label>
                  <input type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" min={0} />
                </div>
                <div className="mb-6">
                  <label className="block font-medium mb-1">Years</label>
                  <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" min={1} max={20} />
                </div>
                {error && <div className="text-red-600 font-medium mt-2">{error}</div>}

                {/* Histogram (Bar Chart) */}
                {result && (
                  <div className="mt-8">
                    <h3 className="font-bold text-lg mb-2 text-gray-800">Growth Over Time</h3>
                    <div className="w-full h-64">
                      <ResponsiveContainer>
                        <ComposedChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                          <Tooltip 
                            formatter={(value, name) => [`₹${Number(value).toLocaleString()}`, name]}
                            labelStyle={{ color: '#000' }}
                          />
                          <Legend />
                          <Bar dataKey="interest" fill="#82ca9d" name="Interest Earned" stackId="a" />
                          <Bar dataKey="balance" fill="#8884d8" name="Principal Balance" stackId="a" />
                          <Line type="monotone" dataKey="balance" stroke="#ff7300" name="Total Balance" strokeWidth={2} dot={false} />
                          <Bar dataKey="interest" fill="#00C49F" name="Interest Earned" />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Summary Card */}
              <div className="space-y-6">
                {result && (
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <h2 className="text-lg font-semibold text-black mb-4">Summary</h2>
                    <div className="text-3xl font-bold text-green-600 mb-2">₹{result.maturity.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
                    <p className="text-black text-sm mb-6">Maturity Value after {result.years} years</p>
                    <div className="space-y-4">
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-black">Principal</span>
                        <span className="text-black">₹{result.principal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-black">Interest</span>
                        <span className="text-black">₹{(result.maturity - result.principal).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold text-black">Total Maturity</span>
                        <span className="font-bold text-green-600">₹{result.maturity.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                    {/* Pie Chart */}
                    <div className="mt-6">
                      <h3 className="font-bold text-lg mb-2 text-gray-800">Composition</h3>
                      <div className="w-full h-48">
                        <ResponsiveContainer>
                          <PieChart>
                            <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                              outerRadius={70}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Download CSV Button */}
          {result && (
            <div className="mb-6 flex items-center gap-4">
              <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Summary (CSV)</button>
              <a ref={csvRef} style={{ display: "none" }}>Download</a>
            </div>
          )}

          {/* Breakdown Table */}
          {result && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-black mb-4">Yearly Breakdown</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border border-blue-100 rounded-xl">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="p-2 text-left">Year</th>
                      <th className="p-2 text-right">Opening Balance</th>
                      <th className="p-2 text-right">Interest Earned</th>
                      <th className="p-2 text-right">Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: result.years }, (_, i) => {
                      const opening = calculateMaturity(result.principal, result.rate, i);
                      const closing = calculateMaturity(result.principal, result.rate, i + 1);
                      return (
                        <tr key={i}>
                          <td className="p-2">{i + 1}</td>
                          <td className="p-2 text-right">₹{opening.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                          <td className="p-2 text-right">₹{(closing - opening).toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                          <td className="p-2 text-right">₹{closing.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
