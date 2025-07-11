'use client';

import React, { useState } from 'react';
import { 
  Building, PiggyBank, Banknote, HandCoins, 
  CalendarDays, ShieldCheck, Percent, TrendingUp, Info, 
  ChevronDown, ChevronUp, Users, FileText, CheckCircle, 
  AlertCircle, Search, Clock, Repeat, Coins
} from 'lucide-react';

// Constants
const BANK_DATA = {
  top10: [
    { name: 'Suryoday Small Finance Bank', rate: '8.40', minAmount: '100', tenure: '6M-10Y', seniorRate: '8.90' },
    { name: 'Utkarsh Small Finance Bank', rate: '8.25', minAmount: '100', tenure: '6M-10Y', seniorRate: '8.75' },
    { name: 'Jana Small Finance Bank', rate: '8.20', minAmount: '1,000', tenure: '1Y-10Y', seniorRate: '8.70' },
    { name: 'Shivalik Small Finance Bank', rate: '8.05', minAmount: '1,000', tenure: '1Y-10Y', seniorRate: '8.55' },
    { name: 'Equitas Small Finance Bank', rate: '7.80', minAmount: '500', tenure: '6M-10Y', seniorRate: '8.30' }
  ],
  public: [
    { name: 'State Bank of India', rate: '6.50', minAmount: '100', tenure: '6M-10Y', seniorRate: '7.00' },
    { name: 'Bank of Baroda', rate: '6.60', minAmount: '100', tenure: '6M-10Y', seniorRate: '7.10' },
    { name: 'Punjab National Bank', rate: '6.70', minAmount: '100', tenure: '6M-10Y', seniorRate: '7.20' }
  ],
  private: [
    { name: 'HDFC Bank', rate: '6.60', minAmount: '100', tenure: '6M-10Y', seniorRate: '7.10' },
    { name: 'ICICI Bank', rate: '6.60', minAmount: '500', tenure: '6M-10Y', seniorRate: '7.10' },
    { name: 'Axis Bank', rate: '6.50', minAmount: '500', tenure: '6M-10Y', seniorRate: '7.00' }
  ],
  postoffice: [
    { name: 'Post Office RD', rate: '6.70', minAmount: '100', tenure: '5Y', seniorRate: 'N/A' }
  ]
};

const RD_TYPES = [
  {
    id: 'standard',
    name: 'Standard Recurring Deposit',
    icon: Repeat,
    description: 'Regular deposits of fixed amount at monthly intervals with fixed interest rates.',
    details: 'Standard RDs offer guaranteed returns and are suitable for disciplined savings with fixed monthly commitments.'
  },
  {
    id: 'flexible',
    name: 'Flexible RD',
    icon: HandCoins,
    description: 'Allows varying deposit amounts each month within specified limits.',
    details: 'Offers more flexibility than standard RDs but may have different interest rate structures.'
  },
  {
    id: 'senior',
    name: 'Senior Citizen RD',
    icon: ShieldCheck,
    description: 'For individuals aged 60+ with additional 0.50% interest benefit.',
    details: 'Special RDs designed for senior citizens with higher interest rates than regular RDs.'
  },
  {
    id: 'tax-saving',
    name: 'Tax-Saving RD',
    icon: Percent,
    description: '5-year lock-in period with tax benefits under Section 80C.',
    details: 'Principal amount qualifies for tax deduction up to ₹1.5 lakh, but interest is taxable.'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Disciplined Savings',
    description: 'Helps cultivate regular savings habit with fixed monthly deposits.'
  },
  {
    icon: Coins,
    title: 'Fixed Returns',
    description: 'Interest rates remain constant throughout the tenure.'
  },
  {
    icon: ShieldCheck,
    title: 'Low Risk',
    description: 'Capital protected investment with guaranteed returns.'
  },
  {
    icon: Clock,
    title: 'Short Tenure Options',
    description: 'Available for periods as short as 6 months unlike FDs.'
  }
];

const FEATURES = [
  {
    icon: PiggyBank,
    title: 'Low Minimum Investment',
    description: 'Start with as low as ₹100 per month in most banks.'
  },
  {
    icon: CalendarDays,
    title: 'Flexible Tenures',
    description: 'Choose tenure from 6 months to 10 years.'
  },
  {
    icon: Banknote,
    title: 'Loan Facility',
    description: 'Avail loans against your RD balance.'
  },
  {
    icon: AlertCircle,
    title: 'Premature Closure',
    description: 'Early withdrawal allowed with penalty charges.'
  }
];

const FAQS = [
  {
    q: 'What is the difference between RD and FD?',
    a: 'FD requires lump sum deposit while RD involves regular monthly deposits. RDs are better for those who want to save small amounts monthly.'
  },
  {
    q: 'Is RD interest compounded quarterly?',
    a: 'Yes, most banks compound RD interest quarterly which gives better returns than simple interest.'
  },
  {
    q: 'Can I change the RD amount after starting?',
    a: 'In standard RDs, the amount is fixed. Some banks offer flexible RDs where you can vary the deposit amount.'
  },
  {
    q: 'Is TDS applicable on RD interest?',
    a: 'Yes, TDS at 10% is deducted if interest exceeds ₹40,000 (₹50,000 for senior citizens) in a financial year.'
  }
];

// Components
const Header = () => (
  <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
    </div>
    
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Recurring Deposit Guide
      </h1>
      <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        Everything you need to know about RDs - current interest rates, types, benefits and features
      </p>
    </div>
  </header>
);

const InterestRatesTable = () => {
  const [selectedCategory, setSelectedCategory] = useState('top10');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = BANK_DATA[selectedCategory].filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <TrendingUp className="w-8 h-8 text-teal-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Current RD Interest Rates</h2>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'top10', name: 'Top 10 Banks', icon: TrendingUp },
            { id: 'public', name: 'Public Sector', icon: Building },
            { id: 'private', name: 'Private Sector', icon: Banknote },
            { id: 'postoffice', name: 'Post Office', icon: HandCoins }
          ].map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedCategory(id)}
              className={`flex items-center px-4 py-2 rounded-full transition-all duration-200 ${
                selectedCategory === id 
                  ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {name}
            </button>
          ))}
        </div>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search banks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-teal-50 to-blue-50">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Bank Name</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Interest Rate (%)</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Min. Monthly Deposit</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Tenure Options</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Senior Citizen Rate (%)</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((bank, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{bank.name}</td>
                <td className="px-4 py-3 text-teal-600 font-semibold">{bank.rate}</td>
                <td className="px-4 py-3">₹{bank.minAmount}</td>
                <td className="px-4 py-3">{bank.tenure}</td>
                <td className="px-4 py-3 text-green-600">{bank.seniorRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Interest rates are compounded quarterly. Rates shown are for general public and are subject to change. Last updated: July 2025.
        </p>
      </div>
    </div>
  );
};

const TypesOfRD = () => {
  const [expandedType, setExpandedType] = useState(null);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <Info className="w-8 h-8 text-teal-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Types of Recurring Deposits</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RD_TYPES.map((type) => (
          <div key={type.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full flex items-center justify-center mr-4">
                  <type.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{type.name}</h3>
              </div>
              <button
                onClick={() => setExpandedType(expandedType === type.id ? null : type.id)}
                className="text-teal-600 hover:text-teal-800 transition-colors"
              >
                {expandedType === type.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">{type.description}</p>
            
            {expandedType === type.id && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">{type.details}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const BenefitsAndFeatures = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Benefits of Recurring Deposits</h2>
      <div className="space-y-6">
        {BENEFITS.map((benefit, index) => (
          <div key={index} className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <benefit.icon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
      <div className="space-y-6">
        {FEATURES.map((feature, index) => (
          <div key={index} className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <feature.icon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800">{faq.q}</span>
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-teal-600" /> : <ChevronDown className="w-5 h-5 text-teal-600" />}
            </button>
            {expandedFAQ === index && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function RDInfoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <InterestRatesTable />
        <TypesOfRD />
        <BenefitsAndFeatures />
        <FAQSection />
      </main>
    </div>
  );
}