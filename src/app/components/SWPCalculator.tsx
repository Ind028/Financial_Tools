
"use client";
import React, { useState } from "react";
import { useRef } from "react";

type SWPMonth = {
  month: number;
  openingBalance: number;
  returns: number;
  withdrawal: number;
  closingBalance: number;
};

function calculateSWP({ initialInvestment, monthlyWithdrawal, annualReturnRate }: { initialInvestment: number; monthlyWithdrawal: number; annualReturnRate: number; }) {
  let months = 0;
  let balance = initialInvestment;
  const monthlyRate = annualReturnRate / 12 / 100;
  let totalWithdrawn = 0;
  let totalReturns = 0;
  const breakdown: SWPMonth[] = [];

  while (balance > 0 && months < 1000) {
    const openingBalance = balance;
    const returns = balance * monthlyRate;
    balance += returns;
    totalReturns += returns;
    let withdrawal = monthlyWithdrawal;
    if (balance < monthlyWithdrawal) {
      withdrawal = balance;
      totalWithdrawn += balance;
      balance = 0;
      months++;
      breakdown.push({
        month: months,
        openingBalance,
        returns,
        withdrawal,
        closingBalance: 0,
      });
      break;
    }
    balance -= withdrawal;
    totalWithdrawn += withdrawal;
    months++;
    breakdown.push({
      month: months,
      openingBalance,
      returns,
      withdrawal,
      closingBalance: balance,
    });
  }

  return {
    months,
    years: Math.floor(months / 12),
    remainingMonths: months % 12,
    totalWithdrawn,
    totalReturns,
    finalBalance: balance,
    breakdown,
  };
}


export default function SWPCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(5000);
  const [annualReturnRate, setAnnualReturnRate] = useState(8);
  const [result, setResult] = useState<
    | {
        months: number;
        years: number;
        remainingMonths: number;
        totalWithdrawn: number;
        totalReturns: number;
        finalBalance: number;
        breakdown: SWPMonth[];
      }
    | null
  >(null);
  const [error, setError] = useState<string>("");
  const csvRef = useRef<HTMLAnchorElement>(null);

  const handleCalculate = () => {
    setError("");
    if (initialInvestment <= 0) {
      setError("Initial investment must be greater than 0.");
      return;
    }
    if (monthlyWithdrawal <= 0) {
      setError("Monthly withdrawal must be greater than 0.");
      return;
    }
    if (annualReturnRate < 0 || annualReturnRate > 100) {
      setError("Annual return rate must be between 0 and 100.");
      return;
    }
    const res = calculateSWP({ initialInvestment, monthlyWithdrawal, annualReturnRate });
    setResult(res);
  };

  // CSV download logic
  const handleDownloadCSV = () => {
    if (!result) return;
    const header = "Month,Opening Balance,Returns,Withdrawal,Closing Balance\n";
    const rows = result.breakdown
      .map(
        (row) =>
          `${row.month},${row.openingBalance.toFixed(2)},${row.returns.toFixed(2)},${row.withdrawal.toFixed(2)},${row.closingBalance.toFixed(2)}`
      )
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "swp-breakdown.csv";
      csvRef.current.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  // Simple chart data
  const chartData = result?.breakdown.map((row) => row.closingBalance) || [];
  const maxBalance = Math.max(...chartData, initialInvestment);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-20 pb-10 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Systematic Withdrawal Plan (SWP) Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Calculate how long your investment will last and total returns with regular withdrawals</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 border border-blue-100">
          <section className="mb-8">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">SWP Calculator</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Enter your investment details to see how long your money will last and the total returns earned.
            </p>
            <div className="space-y-4 mb-6">
              <div className="relative">
                <label className="block font-medium mb-1">
                  Initial Investment (₹)
                </label>
                <input type="number" value={initialInvestment} onChange={e => setInitialInvestment(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" min={0} />
              </div>
              <div className="relative">
                <label className="block font-medium mb-1">
                  Monthly Withdrawal (₹)
                </label>
                <input type="number" value={monthlyWithdrawal} onChange={e => setMonthlyWithdrawal(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" min={0} />
              </div>
              <div className="relative">
                <label className="block font-medium mb-1">
                  Expected Annual Return Rate (%)
                </label>
                <input type="number" value={annualReturnRate} onChange={e => setAnnualReturnRate(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" min={0} max={100} />
              </div>
              <button onClick={handleCalculate} className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-2 rounded font-semibold mt-2 shadow hover:from-blue-700 hover:to-teal-600 transition-all">Calculate</button>
              {error && <div className="text-red-600 font-medium mt-2">{error}</div>}
            </div>
          </section>

          {result && (
            <>
              {/* Summary Card */}
              <section className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-200 flex flex-col md:flex-row gap-6 items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl mb-2 text-blue-800">Summary</h3>
                  <div className="space-y-1 text-lg">
                    <p><span className="font-medium">Duration:</span> {result.years} years {result.remainingMonths} months</p>
                    <p><span className="font-medium">Total Withdrawn:</span> ₹{result.totalWithdrawn.toLocaleString()}</p>
                    <p><span className="font-medium">Total Returns Earned:</span> ₹{result.totalReturns.toLocaleString()}</p>
                    <p><span className="font-medium">Final Balance:</span> ₹{result.finalBalance.toLocaleString()}</p>
                  </div>
                </div>
                {/* Simple Chart */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                  <svg width="100%" height="180" viewBox="0 0 320 180" className="bg-white rounded shadow border border-blue-200">
                    {/* Axes */}
                    <line x1="40" y1="20" x2="40" y2="160" stroke="#2563eb" strokeWidth="2" />
                    <line x1="40" y1="160" x2="300" y2="160" stroke="#2563eb" strokeWidth="2" />
                    {/* Grid lines and labels */}
                    {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
                      <g key={i}>
                        <line x1="40" y1={160 - t * 120} x2="300" y2={160 - t * 120} stroke="#e0e7ff" strokeDasharray="4 2" />
                        <text x="10" y={164 - t * 120} fontSize="12" fill="#2563eb">₹{Math.round(maxBalance * t).toLocaleString()}</text>
                      </g>
                    ))}
                    {/* X axis labels */}
                    <text x="140" y="175" fontSize="12" fill="#2563eb">Month</text>
                    {/* Polyline for balance */}
                    <polyline
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3"
                      points={chartData.map((v, i) => `${40 + (i / (chartData.length - 1 || 1)) * 260},${160 - (v / maxBalance) * 120}`).join(" ")}
                    />
                    {/* X axis ticks */}
                    {chartData.length > 1 && [0, Math.floor(chartData.length / 2), chartData.length - 1].map((idx, i) => (
                      <g key={i}>
                        <line x1={40 + (idx / (chartData.length - 1)) * 260} y1={160} x2={40 + (idx / (chartData.length - 1)) * 260} y2={165} stroke="#2563eb" />
                        <text x={35 + (idx / (chartData.length - 1)) * 260} y={175} fontSize="12" fill="#2563eb">{idx + 1}</text>
                      </g>
                    ))}
                    <text x="60" y="30" fontSize="14" fill="#2563eb">Balance Over Time</text>
                  </svg>
                </div>
              </section>

              {/* Download CSV Button */}
              <div className="mb-6 flex items-center gap-4">
                <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Breakdown (CSV)</button>
                <a ref={csvRef} style={{ display: "none" }}>Download</a>
              </div>

              {/* Monthly Breakdown Table */}
              <section className="overflow-x-auto">
                <table className="min-w-full text-sm border border-blue-100 rounded-xl">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="p-2 text-left">Month</th>
                      <th className="p-2 text-right">Opening Balance</th>
                      <th className="p-2 text-right">Returns</th>
                      <th className="p-2 text-right">Withdrawal</th>
                      <th className="p-2 text-right">Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.breakdown.map((row) => (
                      <tr key={row.month} className={row.closingBalance === 0 ? "bg-red-50" : ""}>
                        <td className="p-2">{row.month}</td>
                        <td className="p-2 text-right">₹{row.openingBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className="p-2 text-right">₹{row.returns.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className="p-2 text-right">₹{row.withdrawal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className="p-2 text-right">₹{row.closingBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
