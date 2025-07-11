'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Building,
  Home,
  LandPlot,
  PiggyBank,
  Banknote,
  HandCoins,
  CalendarDays,
  ShieldCheck,
  Percent,
  ArrowRight,
  Search,
} from 'lucide-react';

interface Scheme {
  id: string;
  icon: React.ElementType;
  name: string;
  description: string;
  interestRate: string;
  tenure: string;
  category: 'post-office' | 'tax-saving' | 'senior' | 'child' | 'general';
  link: string;
}

const schemes: Scheme[] = [
  {
    id: 'fd',
    icon: LandPlot,
    name: 'Fixed Deposit (FD)',
    description: 'Lump-sum deposit for a fixed term with guaranteed returns.',
    interestRate: '6.9% – 7.5%',
    tenure: '1 to 5 years',
    category: 'general',
    link: '/schemes/fixed-deposit',
  },
  {
    id: 'po-savings',
    icon: Banknote,
    name: 'Post Office Savings Account',
    description: 'No lock-in savings with moderate returns.',
    interestRate: '4.0%',
    tenure: 'No lock-in',
    category: 'post-office',
    link: '/schemes/post-office-savings',
  },
  {
    id: 'td',
    icon: CalendarDays,
    name: 'Time Deposit (TD)',
    description: 'Fixed returns for 1 to 5 years.',
    interestRate: '6.9% – 7.5%',
    tenure: '1 to 5 years',
    category: 'post-office',
    link: '/schemes/time-deposit',
  },
  {
    id: 'rd',
    icon: PiggyBank,
    name: 'Recurring Deposit (RD)',
    description: 'Monthly deposits with attractive interest.',
    interestRate: '6.7%',
    tenure: '5 years',
    category: 'post-office',
    link: '/schemes/recurring-deposit',
  },
  {
    id: 'mis',
    icon: HandCoins,
    name: 'Monthly Income Scheme (MIS)',
    description: 'Regular monthly income option.',
    interestRate: '7.4%',
    tenure: '5 years',
    category: 'post-office',
    link: '/schemes/monthly-income',
  },
  {
    id: 'scss',
    icon: ShieldCheck,
    name: 'Senior Citizen Savings Scheme (SCSS)',
    description: 'High interest for senior citizens.',
    interestRate: '8.2%',
    tenure: '5 years',
    category: 'senior',
    link: '/schemes/senior-citizen',
  },
  {
    id: 'nsc',
    icon: Percent,
    name: 'National Savings Certificate (NSC)',
    description: 'Tax-saving option with guaranteed returns.',
    interestRate: '7.7%',
    tenure: '5 years',
    category: 'tax-saving',
    link: '/schemes/national-savings',
  },
  {
    id: 'ppf',
    icon: PiggyBank,
    name: 'Public Provident Fund (PPF)',
    description: 'Long-term savings with tax benefits.',
    interestRate: '7.1%',
    tenure: '15 years',
    category: 'tax-saving',
    link: '/schemes/public-provident',
  },
  {
    id: 'kvp',
    icon: HandCoins,
    name: 'Kisan Vikas Patra (KVP)',
    description: 'Doubles money in ~115 months (~6.9% effective).',
    interestRate: 'Doubles in ~115 months',
    tenure: 'Approx. 9.5 years',
    category: 'general',
    link: '/schemes/kisan-vikas',
  },
  {
    id: 'ssy',
    icon: ShieldCheck,
    name: 'Sukanya Samriddhi Yojana (SSY)',
    description: 'For girl child with highest interest rate.',
    interestRate: '8.2%',
    tenure: 'Until girl turns 21',
    category: 'child',
    link: '/schemes/sukanya-samriddhi',
  },
];

const categories = [
  { id: 'all', name: 'All Schemes', icon: PiggyBank },
  { id: 'post-office', name: 'Post Office', icon: Banknote },
  { id: 'tax-saving', name: 'Tax Saving', icon: Percent },
  { id: 'senior', name: 'Senior Citizen', icon: ShieldCheck },
  { id: 'child', name: 'Child/SSY', icon: HandCoins },
  { id: 'general', name: 'General Savings', icon: CalendarDays },
];

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
          Investment & Savings Schemes
        </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
          Explore top government-backed and fixed-income schemes for secure and smart investing
        </p>
      </div>
    </header>
  );
};

const SchemeCard: React.FC<Scheme> = ({ icon: Icon, name, description, interestRate, tenure, link }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(link);
  };

  return (
    <div 
      className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-start h-full cursor-pointer"
      onClick={handleClick}
    >
      <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-teal-400 to-blue-100 rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-md">
        <Icon className="text-blue-600 w-8 h-8 md:w-10 md:h-10" />
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 leading-snug">
        {name}
      </h3>
      <p className="text-gray-600 mb-4 flex-grow text-base md:text-lg">
        {description}
      </p>
      <div className="text-sm md:text-base text-gray-700 mb-1"><strong>Interest:</strong> {interestRate}</div>
      <div className="text-sm md:text-base text-gray-700 mb-4"><strong>Tenure:</strong> {tenure}</div>
      <div className="mt-auto inline-flex items-center text-blue-600 hover:text-teal-400 font-semibold text-lg md:text-xl transition-colors duration-200 group">
        Learn More
        <ArrowRight className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </div>
  );
};

const CategoryFilter: React.FC<{ 
  activeCategory: string;
  setActiveCategory: (category: string) => void 
}> = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map(({ id, name, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveCategory(id)}
          className={`flex items-center px-4 py-2 rounded-full transition-all duration-200 ${activeCategory === id 
            ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md' 
            : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-blue-50 shadow-sm'}`}
        >
          <Icon className="w-5 h-5 mr-2" />
          {name}
        </button>
      ))}
    </div>
  );
};

const SearchBar: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}> = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="max-w-2xl mx-auto mb-12 relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search schemes..."
        className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-lg text-gray-900"
      />
    </div>
  );
};

export default function Page() {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredSchemes = schemes.filter(scheme => {
    const matchesCategory = activeCategory === 'all' || scheme.category === activeCategory;
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      
      <Header />
      
      <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        
        {filteredSchemes.length > 0 ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
            {filteredSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                {...scheme}
              />
            ))}
          </section>
        ) : (
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Search className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No schemes found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search or filter criteria to find what you're looking for.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}