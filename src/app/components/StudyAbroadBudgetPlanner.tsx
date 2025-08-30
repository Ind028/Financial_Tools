"use client";
import React, { useState } from "react";

export default function StudyAbroadBudgetPlanner() {
  const [months, setMonths] = useState(12);
  const [monthly, setMonthly] = useState({
    rent: 0, groceries: 0, dining: 0, diningMultiplier: 1, entertainment: 0, transport: 0, calls: 0
  });
  const [additional, setAdditional] = useState({
    caution: 0, travel: 0, programFee: 0, insurance: 0, fees: 0, preparation: 0, prerequisites: 0, currency: 0, shopping: 0, travel2: 0, other: 0
  });
  const [budget, setBudget] = useState({
    available: 0, scholarships: 0, family: 0, income: 0, loan: 0, other: 0
  });
  const [safetyNet, setSafetyNet] = useState(0);

  const monthlyTotal = (
    monthly.rent + monthly.groceries + monthly.dining * monthly.diningMultiplier + monthly.entertainment + monthly.transport + monthly.calls
  );
  const additionalTotal = (
    additional.caution + additional.travel + additional.programFee + additional.insurance + additional.fees + additional.preparation + additional.prerequisites + additional.currency + additional.shopping + additional.travel2 + additional.other
  );
  const availableTotal = (
    budget.available + budget.scholarships + budget.family + budget.income + budget.loan + budget.other
  );
  const expectedCost = (monthlyTotal * months + additionalTotal) * (1 + safetyNet / 100);
  const balanceSheet = availableTotal - expectedCost;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-20 pb-10 px-4 md:px-8 lg:px-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Study Abroad Budget Planner</h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Calculate total cost for studying abroad including living expenses</p>
      </header>
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Monthly expenses */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="font-bold text-lg mb-4 bg-gray-100 rounded px-2 py-2">Monthly expenses</h3>
            <div className="space-y-2">
              <label className="block">Rent + utility <input type="number" value={monthly.rent} onChange={e => setMonthly({ ...monthly, rent: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Groceries <input type="number" value={monthly.groceries} onChange={e => setMonthly({ ...monthly, groceries: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Dining <input type="number" value={monthly.dining} onChange={e => setMonthly({ ...monthly, dining: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Dining multiplier <input type="number" value={monthly.diningMultiplier} onChange={e => setMonthly({ ...monthly, diningMultiplier: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Entertainment <input type="number" value={monthly.entertainment} onChange={e => setMonthly({ ...monthly, entertainment: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Public transport <input type="number" value={monthly.transport} onChange={e => setMonthly({ ...monthly, transport: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Calls and internet <input type="number" value={monthly.calls} onChange={e => setMonthly({ ...monthly, calls: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
            </div>
            <div className="mt-4 text-right font-semibold">Expenses for one month <span className="ml-2">{monthlyTotal} USD</span></div>
          </div>
          {/* Additional expenses */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="font-bold text-lg mb-4 bg-gray-100 rounded px-2 py-2">Additional expenses</h3>
            <div className="space-y-2">
              <label className="block">Caution (for rent) <input type="number" value={additional.caution} onChange={e => setAdditional({ ...additional, caution: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Travel to host country <input type="number" value={additional.travel} onChange={e => setAdditional({ ...additional, travel: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Program fee (if any) <input type="number" value={additional.programFee} onChange={e => setAdditional({ ...additional, programFee: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Travel insurance <input type="number" value={additional.insurance} onChange={e => setAdditional({ ...additional, insurance: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Additional fees <input type="number" value={additional.fees} onChange={e => setAdditional({ ...additional, fees: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Preparation <input type="number" value={additional.preparation} onChange={e => setAdditional({ ...additional, preparation: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Prerequisites <input type="number" value={additional.prerequisites} onChange={e => setAdditional({ ...additional, prerequisites: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Local currency <input type="number" value={additional.currency} onChange={e => setAdditional({ ...additional, currency: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Shopping and souvenirs <input type="number" value={additional.shopping} onChange={e => setAdditional({ ...additional, shopping: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Travel <input type="number" value={additional.travel2} onChange={e => setAdditional({ ...additional, travel2: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Other <input type="number" value={additional.other} onChange={e => setAdditional({ ...additional, other: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
            </div>
            <div className="mt-4 text-right font-semibold">Total additional expenses <span className="ml-2">{additionalTotal} USD</span></div>
          </div>
          {/* Available budget */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="font-bold text-lg mb-4 bg-gray-100 rounded px-2 py-2">Available budget</h3>
            <div className="space-y-2">
              <label className="block">Currently available amount <input type="number" value={budget.available} onChange={e => setBudget({ ...budget, available: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Expected scholarships/grants <input type="number" value={budget.scholarships} onChange={e => setBudget({ ...budget, scholarships: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Expected family support <input type="number" value={budget.family} onChange={e => setBudget({ ...budget, family: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Expected income(home/abroad) <input type="number" value={budget.income} onChange={e => setBudget({ ...budget, income: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Expected student loan <input type="number" value={budget.loan} onChange={e => setBudget({ ...budget, loan: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
              <label className="block">Other <input type="number" value={budget.other} onChange={e => setBudget({ ...budget, other: Number(e.target.value) })} className="float-right w-24 border rounded px-2" /></label>
            </div>
            <div className="mt-4 text-right font-semibold">Total available amount <span className="ml-2">{availableTotal} USD</span></div>
          </div>
        </div>
        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-orange-200 rounded-xl p-8 text-center">
            <div className="mb-2 flex items-center justify-center gap-2">
              <span>Financial safety net</span>
              <select value={safetyNet} onChange={e => setSafetyNet(Number(e.target.value))} className="border rounded px-2 py-1">
                {[0, 5, 10, 15, 20].map(v => <option key={v} value={v}>{v}%</option>)}
              </select>
            </div>
            <h2 className="font-bold text-2xl mt-2 mb-2">Total expected cost of studying abroad</h2>
            <div className="text-3xl font-extrabold">{expectedCost} USD</div>
          </div>
          <div className="bg-orange-200 rounded-xl p-8 text-center">
            <h2 className="font-bold text-2xl mt-2 mb-2">Study abroad balance sheet</h2>
            <div className="text-3xl font-extrabold">{balanceSheet} USD</div>
          </div>
        </div>
      </div>
    </div>
  );
}
