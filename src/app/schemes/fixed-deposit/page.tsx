'use client';

import React, { useState } from 'react';
import { 
  Building, PiggyBank, Banknote, HandCoins, 
  CalendarDays, ShieldCheck, Percent, TrendingUp, Info, 
  ChevronDown, ChevronUp, Users, FileText, CheckCircle, 
  AlertCircle, Search 
} from 'lucide-react';

// Constants
const BANK_DATA = {
  top20: [
    { name: 'slice Small Finance Bank', highest: '8.50', oneYear: '6.75', threeYear: '8.25', fiveYear: '7.75', additional: '0.50' },
    { name: 'Suryoday Small Finance Bank', highest: '8.40', oneYear: '7.90', threeYear: '8.40', fiveYear: '8.00', additional: '0.40' },
    { name: 'Utkarsh Small Finance Bank', highest: '8.25', oneYear: '6.25', threeYear: '8.25', fiveYear: '7.75', additional: '0.50' },
    { name: 'Jana Small Finance Bank', highest: '8.20', oneYear: '7.50', threeYear: '7.75', fiveYear: '8.20', additional: '0.50' },
    { name: 'Shivalik Small Finance Bank', highest: '8.05', oneYear: '6.00', threeYear: '7.50', fiveYear: '6.50', additional: '0.50' }
  ],
  public: [
    { name: 'Bank of Baroda', highest: '6.60', oneYear: '6.50', threeYear: '6.50', fiveYear: '6.40' },
    { name: 'Bank of India', highest: '7.00', oneYear: '6.50', threeYear: '6.25', fiveYear: '6.00' }
  ],
  private: [
    { name: 'Bandhan Bank', highest: '7.40', oneYear: '7.25', threeYear: '7.25', fiveYear: '5.85' },
    { name: 'DCB Bank', highest: '7.40', oneYear: '7.00', threeYear: '7.00', fiveYear: '7.00' }
  ],
  postoffice: [
    { name: '1 Year', rate: '6.90' },
    { name: '2 Years', rate: '7.00' }
  ]
};

const FD_TYPES = [
  {
    id: 'standard',
    name: 'Standard Fixed Deposit',
    icon: PiggyBank,
    description: 'Can be opened by Resident Indians, firms, companies, etc. Higher interest rates than savings accounts.',
    details: 'Standard FDs offer guaranteed returns and are suitable for all types of investors looking for safe investment options.'
  },
  {
    id: 'tax-saving',
    name: 'Tax-Saving FD',
    icon: Percent,
    description: 'Allows tax deduction up to Rs. 1.5 lakh under Section 80C with 5-year lock-in period.',
    details: 'Only available for Resident Individuals and HUFs. Principal amount qualifies for tax deduction, but interest is taxable.'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Guaranteed Returns',
    description: 'Fixed interest rates remain same till maturity, providing income certainty.'
  },
  {
    icon: ShieldCheck,
    title: 'Capital Protection',
    description: 'Up to Rs 5 lakh insured under DICGC for scheduled bank deposits.'
  },
  {
    icon: Percent,
    title: 'Tax Benefits',
    description: 'Tax deduction up to Rs 1.5 lakh under Section 80C for tax-saving FDs.'
  },
  {
    icon: HandCoins,
    title: 'Loan Facility',
    description: 'Use FD as collateral to avail loans and secured credit cards.'
  }
];

const FEATURES = [
  {
    icon: PiggyBank,
    title: 'Low Minimum Deposit',
    description: 'Start with as low as Rs 100 minimum deposit amount.'
  },
  {
    icon: CalendarDays,
    title: 'Flexible Tenure',
    description: 'Choose tenure from 7 days to 10 years based on your needs.'
  },
  {
    icon: TrendingUp,
    title: 'Multiple Payout Options',
    description: 'Monthly, quarterly, half-yearly, yearly or cumulative interest options.'
  },
  {
    icon: AlertCircle,
    title: 'Premature Withdrawal',
    description: 'Early withdrawal allowed subject to penalty charges.'
  }
];

const FAQS = [
  {
    q: 'Why should I invest in FD?',
    a: 'FDs offer guaranteed returns, capital protection up to Rs 5 lakh under DICGC, tax benefits for tax-saving FDs, and can be used as collateral for loans and credit cards.'
  },
  {
    q: 'What is the minimum deposit amount for FD?',
    a: 'The minimum deposit amount is generally Rs 1,000 for most banks, though some allow as low as Rs 100 for tax-saving FDs.'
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
        Fixed Deposit Guide
      </h1>
      <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        Everything you need to know about Fixed Deposits - rates, types, benefits, and how to invest
      </p>
    </div>
  </header>
);

const InterestRatesTable = () => {
  const [selectedCategory, setSelectedCategory] = useState('top20');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = BANK_DATA[selectedCategory].filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <TrendingUp className="w-8 h-8 text-teal-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Current Interest Rates</h2>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <CategorySelector 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        
        <SearchInput 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>
      
      <RatesTable 
        selectedCategory={selectedCategory}
        data={filteredData}
      />
    </div>
  );
};

const CategorySelector = ({ selectedCategory, setSelectedCategory }) => (
  <div className="flex flex-wrap gap-2">
    {[
      { id: 'top20', name: 'Top 20 Banks', icon: TrendingUp },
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
);

const SearchInput = ({ searchTerm, setSearchTerm }) => (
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
);

const RatesTable = ({ selectedCategory, data }) => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="bg-gradient-to-r from-teal-50 to-blue-50">
          <th className="px-4 py-3 text-left font-semibold text-gray-700">Bank Name</th>
          {selectedCategory === 'postoffice' ? (
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Interest Rate (%)</th>
          ) : (
            <>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Highest Rate (%)</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">1 Year (%)</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">3 Year (%)</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">5 Year (%)</th>
              {selectedCategory === 'top20' && (
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Senior Citizen Benefit (%)</th>
              )}
            </>
          )}
        </tr>
      </thead>
      <tbody>
        {data.map((bank, index) => (
          <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-gray-800">{bank.name}</td>
            {selectedCategory === 'postoffice' ? (
              <td className="px-4 py-3 text-teal-600 font-semibold">{bank.rate}</td>
            ) : (
              <>
                <td className="px-4 py-3 text-teal-600 font-semibold">{bank.highest}</td>
                <td className="px-4 py-3">{bank.oneYear}</td>
                <td className="px-4 py-3">{bank.threeYear}</td>
                <td className="px-4 py-3">{bank.fiveYear}</td>
                {selectedCategory === 'top20' && (
                  <td className="px-4 py-3 text-green-600">{bank.additional}</td>
                )}
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const TypesOfFD = () => {
  const [expandedType, setExpandedType] = useState(null);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <Info className="w-8 h-8 text-teal-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Types of Fixed Deposits</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FD_TYPES.map((type) => (
          <FDTypeCard 
            key={type.id}
            type={type}
            isExpanded={expandedType === type.id}
            onToggle={() => setExpandedType(expandedType === type.id ? null : type.id)}
          />
        ))}
      </div>
    </div>
  );
};

const FDTypeCard = ({ type, isExpanded, onToggle }) => (
  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full flex items-center justify-center mr-4">
          <type.icon className="w-6 h-6 text-teal-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{type.name}</h3>
      </div>
      <button
        onClick={onToggle}
        className="text-teal-600 hover:text-teal-800 transition-colors"
      >
        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>
    </div>
    
    <p className="text-gray-600 mb-4">{type.description}</p>
    
    {isExpanded && (
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-gray-700">{type.details}</p>
      </div>
    )}
  </div>
);

const BenefitsAndFeatures = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
    <InfoSection 
      title="Benefits of Fixed Deposits"
      items={BENEFITS}
      iconColor="text-green-600"
      bgColor="from-green-100 to-teal-100"
    />
    
    <InfoSection 
      title="Key Features"
      items={FEATURES}
      iconColor="text-blue-600"
      bgColor="from-blue-100 to-teal-100"
    />
  </div>
);

const InfoSection = ({ title, items, iconColor, bgColor }) => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{title}</h2>
    <div className="space-y-6">
      {items.map((item, index) => (
        <InfoItem 
          key={index}
          icon={item.icon}
          title={item.title}
          description={item.description}
          iconColor={iconColor}
          bgColor={bgColor}
        />
      ))}
    </div>
  </div>
);

const InfoItem = ({ icon: Icon, title, description, iconColor, bgColor }) => (
  <div className="flex items-start">
    <div className={`w-12 h-12 bg-gradient-to-br ${bgColor} rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
      <Icon className={`w-6 h-6 ${iconColor}`} />
    </div>
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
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
          <FAQItem 
            key={index}
            question={faq.q}
            answer={faq.a}
            isExpanded={expandedFAQ === index}
            onToggle={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer, isExpanded, onToggle }) => (
  <div className="border border-gray-200 rounded-lg">
    <button
      onClick={onToggle}
      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
    >
      <span className="font-medium text-gray-800">{question}</span>
      {isExpanded ? <ChevronUp className="w-5 h-5 text-teal-600" /> : <ChevronDown className="w-5 h-5 text-teal-600" />}
    </button>
    {isExpanded && (
      <div className="px-6 pb-4">
        <p className="text-gray-600">{answer}</p>
      </div>
    )}
  </div>
);

export default function FDInfoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <InterestRatesTable />
        <TypesOfFD />
        <BenefitsAndFeatures />
        <FAQSection />
      </main>
    </div>
  );
}