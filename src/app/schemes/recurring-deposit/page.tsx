'use client';

import React, { useEffect, useState } from 'react';
import {
  Building, PiggyBank, Banknote, HandCoins,
  CalendarDays, ShieldCheck, Percent, TrendingUp, Info,
  ChevronDown, ChevronUp, Users, FileText, CheckCircle,
  AlertCircle, Search, Clock, Repeat, Coins, Scale, XCircle // Added Scale and XCircle
} from 'lucide-react';

// --- Constants (No changes needed here, keeping as is) ---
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

// --- Header Component (Reverted to original simple styling) ---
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

// --- New BankComparisonModal Component (Simplified styling) ---
const BankComparisonModal = ({ banks, onClose }) => {
  if (banks.length === 0) return null;

  // Features to compare - tailored to what's available and useful for RD comparison
  const featuresToCompare = [
    { label: 'Bank Name', key: 'bank_name', type: 'string' },
    { label: 'Bank Type', key: 'bank_type', type: 'string' },
    { label: 'Min. Monthly Deposit', key: 'min_monthly_deposit', type: 'currency' },
    { label: 'Highest General Rate', key: 'max_general_rate', type: 'percentage' },
    { label: 'Highest Senior Rate', key: 'max_senior_rate', type: 'percentage' },
    { label: 'Verified', key: 'is_verified', type: 'boolean' }
  ];

  // Helper to format tenure for display in the modal's detailed tenure list
  const formatMonthsToYearsMonths = (months) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years > 0 && remainingMonths > 0) return `${years}Y ${remainingMonths}M`;
    if (years > 0) return `${years} Years`;
    return `${remainingMonths} Months`;
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition-colors"
          aria-label="Close comparison"
        >
          <XCircle className="w-6 h-6" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 text-center">Bank Comparison</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Feature</th>
                {banks.map((bank, index) => (
                  <th key={index} className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                    {/* Basic logo display if available, otherwise no logo */}
                    {bank.bank_logo_url && <img src={bank.bank_logo_url} alt={`${bank.bank_name} logo`} className="h-8 mx-auto mb-2" onError={(e) => e.target.src = '/placeholder-bank-logo.png'} />}
                    {bank.bank_name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featuresToCompare.map((feature, fIndex) => (
                <tr key={fIndex} className="border-b border-gray-100 last:border-b-0">
                  <td className="px-4 py-3 font-medium text-gray-700 text-sm">{feature.label}</td>
                  {banks.map((bank, bIndex) => {
                    let value = bank[feature.key];
                    if (feature.type === 'currency') {
                      value = value !== undefined && value !== null ? `₹${value.toLocaleString('en-IN')}` : 'N/A';
                    } else if (feature.type === 'percentage') {
                      value = value !== undefined && value !== null ? `${value.toFixed(2)}%` : 'N/A';
                    } else if (feature.type === 'boolean') {
                      value = value ? 'Yes' : 'No';
                    } else if (value === null || value === undefined || value === '') {
                        value = 'N/A';
                    }
                    return (
                      <td key={`${fIndex}-${bIndex}`} className="px-4 py-3 text-center text-gray-800 text-sm">
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
              {/* Row for all tenure details */}
              <tr className="border-b border-gray-100 last:border-b-0 bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-700 text-sm">All Tenure Rates</td>
                {banks.map((bank, bIndex) => (
                  <td key={`tenure-details-${bIndex}`} className="px-4 py-3 text-center text-gray-800 text-sm">
                    {bank.tenures && bank.tenures.length > 0 ? (
                      <ul className="list-disc list-inside text-left mx-auto max-w-xs space-y-1">
                        {bank.tenures
                          .sort((a, b) => a.tenure_in_months - b.tenure_in_months) // Sort tenures
                          .map((t, tIndex) => (
                          <li key={tIndex}>
                            {formatMonthsToYearsMonths(t.tenure_in_months)}: Gen {t.interest_rate_general.toFixed(2)}% / Sen {t.interest_rate_senior.toFixed(2)}%
                          </li>
                        ))}
                      </ul>
                    ) : 'No specific tenures available'}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-center text-xs text-gray-600">
          <p>Comparison details are based on available data. Rates are indicative and subject to change.</p>
        </div>
      </div>
    </div>
  );
};

// --- InterestRatesTable Component (Modified for comparison and removed tenure column) ---
const InterestRatesTable = () => {
  const [selectedCategory, setSelectedCategory] = useState('all'); // Default to 'all' to show all data initially
  const [searchTerm, setSearchTerm] = useState('');
  const [bankData, setBankData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBanksForComparison, setSelectedBanksForComparison] = useState([]); // State for comparison
  const [showComparisonModal, setShowComparisonModal] = useState(false); // State for modal visibility

  const BASE_URL = 'http://127.0.0.1:8000/rds/';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setBankData([]); // Clear previous data when category changes

      try {
        let url = BASE_URL;
        if (selectedCategory === 'top10') {
          url += '?top_n=10';
        } else if (selectedCategory !== 'all') { // 'all' category means no filter parameter
          url += `?bank_type=${selectedCategory}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Enhance data for display and comparison modal
        const formattedData = data.map(bank => {
          const tenures = bank.tenures || [];

          let maxGeneralRate = 0;
          let maxSeniorRate = 0;

          if (tenures.length > 0) {
            maxGeneralRate = Math.max(...tenures.map(t => t.interest_rate_general));
            maxSeniorRate = Math.max(...tenures.map(t => t.interest_rate_senior));
          }

          return {
            id: bank.id, // Keep the original ID for comparison
            bank_name: bank.bank_name,
            bank_logo_url: bank.bank_logo_url,
            bank_type: bank.bank_type,
            is_verified: bank.is_verified,
            application_url: bank.application_url,
            min_monthly_deposit: bank.min_monthly_deposit || 100, // Default to 100 if null/missing
            tenures: tenures, // Keep full tenure data for modal comparison
            display_rate: maxGeneralRate.toFixed(2), // For main table
            display_senior_rate: isNaN(maxSeniorRate) ? 'N/A' : maxSeniorRate.toFixed(2), // For main table
            // Add these directly for modal to consume without re-calculating if needed
            max_general_rate: maxGeneralRate,
            max_senior_rate: maxSeniorRate
          };
        });

        setBankData(formattedData);
      } catch (err) {
        console.error('API fetch error:', err);
        setError('Failed to fetch interest rates. Please try again later.');
        setBankData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory, BASE_URL]); // Depend on selectedCategory to refetch data

  const handleCompareClick = (bank) => {
    setSelectedBanksForComparison((prevSelected) => {
      // If already selected, remove it
      if (prevSelected.some(b => b.id === bank.id)) {
        return prevSelected.filter(b => b.id !== bank.id);
      }
      // If less than 2, add it
      if (prevSelected.length < 2) {
        return [...prevSelected, bank];
      }
      // If 2 are already selected and a new one is clicked, do nothing
      return prevSelected;
    });
  };

  const handleClearComparison = () => {
    setSelectedBanksForComparison([]);
    setShowComparisonModal(false);
  };

  const filteredData = bankData.filter(bank =>
    bank.bank_name.toLowerCase().includes(searchTerm.toLowerCase())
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
            { id: 'all', name: 'All Banks', icon: Users }, // New 'All Banks' category
            { id: 'top10', name: 'Top 10', icon: TrendingUp },
            { id: 'public', name: 'Public Sector', icon: Building },
            { id: 'private', name: 'Private Sector', icon: Banknote },
            { id: 'post_office', name: 'Post Office', icon: HandCoins }
          ].map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setSelectedCategory(id);
                handleClearComparison(); // Clear comparison when changing category
              }}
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

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600 flex items-center justify-center">
            <Clock className="animate-spin mr-2" /> Loading interest rates...
          </p>
        </div>
      ) : error ? (
        <div className="text-center py-8 text-red-600">
          <AlertCircle className="inline-block mr-2" /> {error}
        </div>
      ) : filteredData.length === 0 ? (
        <div className="text-center py-8 text-gray-600">
          <Info className="inline-block mr-2" /> No banks found for this category or search term.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-teal-50 to-blue-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Bank Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Highest Rate (%)</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Min. Monthly Deposit</th>
                {/* Removed Tenure Options column as requested */}
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Highest Senior Rate (%)</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Compare</th> {/* Added Compare column */}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((bank) => {
                const isSelectedForComparison = selectedBanksForComparison.some(b => b.id === bank.id);
                const compareButtonDisabled = selectedBanksForComparison.length >= 2 && !isSelectedForComparison;

                return (
                  <tr key={bank.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800 flex items-center">
                      {bank.bank_name}
                    </td>
                    <td className="px-4 py-3 text-teal-600 font-semibold">{bank.display_rate}</td>
                    <td className="px-4 py-3 text-black ">₹{bank.min_monthly_deposit.toLocaleString('en-IN')}</td>
                    {/* Removed Tenure Options cell */}
                    <td className="px-4 py-3 text-green-600">{bank.display_senior_rate}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleCompareClick(bank)}
                        disabled={compareButtonDisabled}
                        className={`inline-flex items-center px-3 py-1.5 rounded text-xs font-medium transition-colors duration-200
                          ${isSelectedForComparison
                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                            : compareButtonDisabled
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                        title={compareButtonDisabled && !isSelectedForComparison ? "Select up to 2 banks" : isSelectedForComparison ? "Remove from comparison" : "Add to comparison"}
                      >
                        {isSelectedForComparison ? (
                          <>
                            <XCircle className="w-3 h-3 mr-1" /> Remove
                          </>
                        ) : (
                          <>
                            <Scale className="w-3 h-3 mr-1" /> Compare
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selectedBanksForComparison.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4 flex items-center justify-between z-40">
          <div className="flex items-center space-x-3">
            <span className="text-gray-700 font-medium text-sm">Selected for Comparison ({selectedBanksForComparison.length}/2):</span>
            {selectedBanksForComparison.map(bank => (
              <span key={bank.id} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-800">
                {/* Basic logo display if available */}
                {bank.bank_logo_url && <img src={bank.bank_logo_url} alt="Bank logo" className="w-4 h-4 mr-1 rounded-full" onError={(e) => e.target.src = '/placeholder-bank-logo.png'} />}
                {bank.bank_name}
                <button
                  onClick={() => handleCompareClick(bank)}
                  className="ml-1 text-blue-600 hover:text-blue-900"
                  aria-label={`Remove ${bank.bank_name}`}
                >
                  <XCircle className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleClearComparison}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              Clear All
            </button>
            <button
              onClick={() => setShowComparisonModal(true)}
              disabled={selectedBanksForComparison.length < 2}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors duration-200
                ${selectedBanksForComparison.length === 2
                  ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:opacity-90'
                  : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
            >
              Compare ({selectedBanksForComparison.length}/2)
            </button>
          </div>
        </div>
      )}

      {showComparisonModal && (
        <BankComparisonModal
          banks={selectedBanksForComparison}
          onClose={() => setShowComparisonModal(false)}
        />
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Interest rates are compounded quarterly. Rates shown are the highest available for general public and senior citizens for various tenures and are subject to change. Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}.
        </p>
      </div>
    </div>
  );
};

// --- Other Components (Reverted to original simple styling) ---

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