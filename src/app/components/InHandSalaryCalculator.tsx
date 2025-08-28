"use client";
import React, { useState } from "react";

export default function InHandSalaryCalculator() {
  const [ctc, setCtc] = useState(600000);
  const [basic, setBasic] = useState(0);
  const [hra, setHra] = useState(0);
  const [other, setOther] = useState(0);
  const [pf, setPf] = useState(0);
  const [gratuity, setGratuity] = useState(0);
  const [tax, setTax] = useState(0);
  const [inHand, setInHand] = useState(0);
  const [bonusPct, setBonusPct] = useState(15);
  const [profTax, setProfTax] = useState(200);
  const [employerPf, setEmployerPf] = useState(1800);
  const [employeePf, setEmployeePf] = useState(1800);
  const [addDed1, setAddDed1] = useState(0);
  const [addDed2, setAddDed2] = useState(0);
  const [monthlyDeductions, setMonthlyDeductions] = useState(0);
  const [annualDeductions, setAnnualDeductions] = useState(0);
  const [takeHomeMonthly, setTakeHomeMonthly] = useState(0);
  const [takeHomeAnnual, setTakeHomeAnnual] = useState(0);

  const calculate = () => {
    // Basic: 40% of CTC (default)
    const basicSalary = basic > 0 ? basic : ctc * 0.4;
    // HRA: 50% of basic (default)
    const hraVal = hra > 0 ? hra : basicSalary * 0.5;
    // Other: remainder
    const otherVal = other > 0 ? other : ctc - (basicSalary + hraVal);
    // PF: 12% of basic
    const pfVal = pf > 0 ? pf : basicSalary * 0.12;
    // Gratuity: 4.81% of basic
    const gratuityVal = gratuity > 0 ? gratuity : basicSalary * 0.0481;
    // Tax: simple slab (for demo, not accurate)
    let taxVal = 0;
    if (ctc > 250000) taxVal += (Math.min(ctc, 500000) - 250000) * 0.05;
    if (ctc > 500000) taxVal += (Math.min(ctc, 1000000) - 500000) * 0.2;
    if (ctc > 1000000) taxVal += (ctc - 1000000) * 0.3;
    const bonus = (ctc * bonusPct) / 100;
    const annualProfTax = profTax * 12;
    const annualEmployerPf = employerPf * 12;
    const annualEmployeePf = employeePf * 12;
    const annualAddDed1 = addDed1 * 12;
    const annualAddDed2 = addDed2 * 12;
    const totalAnnualDeductions = annualProfTax + annualEmployerPf + annualEmployeePf + annualAddDed1 + annualAddDed2;
    const totalMonthlyDeductions = totalAnnualDeductions / 12;
    const takeHomeAnnualSalary = ctc - bonus - totalAnnualDeductions;
    const takeHomeMonthlySalary = takeHomeAnnualSalary / 12;
    setBasic(Math.round(basicSalary));
    setHra(Math.round(hraVal));
    setOther(Math.round(otherVal));
    setPf(Math.round(pfVal));
    setGratuity(Math.round(gratuityVal));
    setTax(Math.round(taxVal));
    setInHand(Math.round((ctc - pfVal - gratuityVal - taxVal) / 12));
    setMonthlyDeductions(Math.round(totalMonthlyDeductions));
    setAnnualDeductions(Math.round(totalAnnualDeductions));
    setTakeHomeMonthly(Math.round(takeHomeMonthlySalary));
    setTakeHomeAnnual(Math.round(takeHomeAnnualSalary));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-20 pb-10 px-4 md:px-8 lg:px-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">In-Hand Salary Calculator</h1>
      </header>
      <div className="max-w-xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100">
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Cost to Company (CTC)</label>
              <input type="number" value={ctc} onChange={e => setCtc(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Bonus Included in CTC (%)</label>
              <input type="number" value={bonusPct} onChange={e => setBonusPct(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} max={100} />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Professional Tax</label>
              <input type="number" value={profTax} onChange={e => setProfTax(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Employer PF</label>
              <input type="number" value={employerPf} onChange={e => setEmployerPf(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Employee PF</label>
              <input type="number" value={employeePf} onChange={e => setEmployeePf(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Additional Deduction (Optional)</label>
              <input type="number" value={addDed1} onChange={e => setAddDed1(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Additional Deduction (Optional)</label>
              <input type="number" value={addDed2} onChange={e => setAddDed2(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
            </div>
          </div>
          <button onClick={calculate} className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-2 rounded font-semibold mt-2 shadow hover:from-blue-700 hover:to-teal-600 transition-all">Calculate</button>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <h3 className="font-bold text-blue-800 mb-2">Breakdown</h3>
              <p>Basic: ₹{basic.toLocaleString()}</p>
              <p>HRA: ₹{hra.toLocaleString()}</p>
              <p>Other: ₹{other.toLocaleString()}</p>
              <p>PF: ₹{pf.toLocaleString()}</p>
              <p>Gratuity: ₹{gratuity.toLocaleString()}</p>
              <p>Tax (approx): ₹{tax.toLocaleString()}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 flex flex-col justify-center items-center">
              <h3 className="font-bold text-blue-800 mb-2">Monthly In-Hand</h3>
              <p className="text-2xl font-extrabold">₹{inHand.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex flex-col gap-2 text-lg text-gray-700">
              <div className="flex justify-between"><span>Total Monthly Deductions</span><span>₹{monthlyDeductions.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Total Annual Deductions</span><span>₹{annualDeductions.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold text-blue-800"><span>Take Home Monthly Salary</span><span>₹{takeHomeMonthly.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold text-blue-800"><span>Take Home Annual Salary</span><span>₹{takeHomeAnnual.toLocaleString()}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
