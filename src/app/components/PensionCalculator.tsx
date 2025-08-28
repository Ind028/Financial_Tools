"use client";
import React, { useState } from "react";

const INCOME_OPTIONS = [
  "< 2.5 Lacs",
  "2.5 Lacs - 5 Lacs",
  "5 Lacs - 7 Lacs",
  "7 Lacs - 10 Lacs",
  "> 10 Lacs",
];
const GENDERS = ["Male", "Female", "other"];

export default function PensionCalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(10); // annual %
  const [currentCorpus, setCurrentCorpus] = useState(0);
  const [incomeRange, setIncomeRange] = useState(INCOME_OPTIONS[0]);
  const [dob, setDob] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState(GENDERS[0]);
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [nri, setNri] = useState("No");
  const [sbiEmployee, setSbiEmployee] = useState("No");
  const [state, setState] = useState("");

  // Calculate years to retirement
  const years = retirementAge - currentAge;
  // Convert annual return to monthly
  const monthlyRate = expectedReturn / 12 / 100;
  const months = years * 12;

  // Future value of current corpus
  const futureCorpus = currentCorpus * Math.pow(1 + monthlyRate, months);
  // Future value of monthly investments (ordinary annuity formula)
  const futureInvestments = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  // Total corpus at retirement
  const totalCorpus = futureCorpus + futureInvestments;

  // Auto-calculate age from DOB
  React.useEffect(() => {
    if (dob) {
      const birth = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      setCurrentAge(age);
    }
  }, [dob]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-20 pb-10 px-4 md:px-8 lg:px-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Pension Calculator</h1>
      </header>
      <div className="max-w-xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100">
          <div className="mb-4">
            <label className="block font-medium mb-1">Current Annual Income</label>
            <div className="flex flex-wrap gap-2">
              {INCOME_OPTIONS.map(opt => (
                <label key={opt} className={`px-3 py-1 rounded border cursor-pointer ${incomeRange === opt ? 'bg-blue-100 border-blue-400 font-semibold' : 'border-blue-200 bg-white'}`}>
                  <input type="radio" name="income" value={opt} checked={incomeRange === opt} onChange={() => setIncomeRange(opt)} className="mr-2" />
                  {opt}
                </label>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Date of Birth</label>
            <input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
            {dob && <div className="text-xs text-blue-700 mt-1">Your age is {currentAge} years</div>}
          </div>
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">First Name</label>
              <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Last Name</label>
              <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Gender</label>
            <div className="flex gap-4">
              {GENDERS.map(opt => (
                <label key={opt} className="flex items-center gap-1">
                  <input type="radio" name="gender" value={opt} checked={gender === opt} onChange={() => setGender(opt)} />
                  {opt}
                </label>
              ))}
            </div>
          </div>
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Mobile Number</label>
              <input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Email ID</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Are you NRI/PIO/OCI?</label>
            <div className="flex gap-4">
              {['Yes', 'No'].map(opt => (
                <label key={opt} className="flex items-center gap-1">
                  <input type="radio" name="nri" value={opt} checked={nri === opt} onChange={() => setNri(opt)} />
                  {opt}
                </label>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Are you or your spouse working/retired from State Bank Group?</label>
            <div className="flex gap-4">
              {['Yes', 'No'].map(opt => (
                <label key={opt} className="flex items-center gap-1">
                  <input type="radio" name="sbiEmployee" value={opt} checked={sbiEmployee === opt} onChange={() => setSbiEmployee(opt)} />
                  {opt}
                </label>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">State</label>
            <input type="text" value={state} onChange={e => setState(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2" />
          </div>
          <hr className="my-6" />
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Current Retirement Corpus (₹)</label>
              <input type="number" value={currentCorpus} min={0} onChange={e => setCurrentCorpus(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Investment (₹)</label>
              <input type="number" value={monthlyInvestment} min={0} onChange={e => setMonthlyInvestment(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
          </div>
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Retirement Age</label>
              <input type="number" value={retirementAge} min={currentAge+1} max={80} onChange={e => setRetirementAge(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Expected Return (% p.a.)</label>
              <input type="number" value={expectedReturn} min={1} max={20} onChange={e => setExpectedReturn(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" />
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-6 mt-4 border border-blue-200">
            <h3 className="font-bold text-xl mb-2 text-blue-800">Estimated Retirement Corpus</h3>
            <p className="text-lg">₹{totalCorpus.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
