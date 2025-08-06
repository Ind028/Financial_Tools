"use client";
import React, { useState } from "react";

const CATEGORIES = [
  "Venue", "Catering", "Decor", "Photography", "Attire", "Jewelry", "Invitations", "Entertainment", "Gifts", "Miscellaneous"
];

const SECTIONS = [
  {
    name: "Bride & Groom",
    categories: ["Attire", "Jewelry", "Gifts", "Miscellaneous"],
  },
  {
    name: "Subcontractors",
    categories: ["Photography", "Invitations", "Entertainment", "Decor"],
  },
  {
    name: "Venue, Food & Drinks",
    categories: ["Venue", "Catering"],
  },
];

export default function WeddingBudgetCalculator() {
  const [budget, setBudget] = useState(500000);
  const [guests, setGuests] = useState(100);
  const [breakdown, setBreakdown] = useState<{ [key: string]: number }>(CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {}));
  const [remaining, setRemaining] = useState(budget);

  const handleChange = (cat: string, value: number) => {
    const newBreakdown = { ...breakdown, [cat]: value };
    setBreakdown(newBreakdown);
    const total = Object.values(newBreakdown).reduce((a, b) => a + b, 0);
    setRemaining(budget - total);
  };

  const totalSpent = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const avgPerGuest = guests > 0 ? totalSpent / guests : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-20 pb-10 px-4 md:px-8 lg:px-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Wedding Budget Calculator</h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Plan and budget for your wedding expenses with category breakdown</p>
      </header>
      <div className="max-w-xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100">
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Total Budget (₹)</label>
              <input type="number" value={budget} onChange={e => { setBudget(Number(e.target.value)); setRemaining(Number(e.target.value) - totalSpent); }} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Number of Guests</label>
              <input type="number" value={guests} onChange={e => setGuests(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={1} />
            </div>
          </div>
          {SECTIONS.map(section => (
            <div key={section.name} className="mb-6">
              <h3 className="font-bold text-lg mb-2 text-blue-700">{section.name}</h3>
              {section.categories.map(cat => (
                <div key={cat} className="mb-2 flex items-center justify-between">
                  <label className="font-medium">{cat}</label>
                  <input type="number" value={breakdown[cat]} onChange={e => handleChange(cat, Number(e.target.value))} className="w-32 border border-blue-200 rounded px-3 py-1" min={0} max={budget} />
                </div>
              ))}
              <div className="text-right text-sm text-blue-800 font-semibold mt-2">
                Section Total: ₹{section.categories.reduce((sum, cat) => sum + (breakdown[cat] || 0), 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
          ))}
          <div className="bg-blue-50 rounded-xl p-6 mt-4 border border-blue-200">
            <h3 className="font-bold text-xl mb-2 text-blue-800">Remaining Budget</h3>
            <p className="text-lg">₹{remaining.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
            <div className="mt-2 text-blue-700 font-semibold">Total Spent: ₹{totalSpent.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            <div className="mt-2 text-blue-700 font-semibold">Average Cost per Guest: ₹{avgPerGuest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
