'use client';

import React, { useState, useEffect } from 'react';
import {
    Building, PiggyBank, Banknote, HandCoins,
    CalendarDays, ShieldCheck, Percent, TrendingUp, Info,
    ChevronDown, ChevronUp, Users, FileText, CheckCircle,
    AlertCircle, Search, Clock, CheckSquare, XSquare, Equal, Scale, XCircle
} from 'lucide-react';
import moment from 'moment-timezone';

// --- Helper Functions ---

/**
 * Transforms raw FD data from the backend into a more usable format for display.
 * It calculates the highest general citizen rate and the highest senior citizen rate.
 * It extracts rates for common tenor periods by intelligently parsing tenor strings and categorizes banks by 'bank_type'.
 * @param {Array} rawData - The raw FD data array received from the API.
 * @returns {Object} - An object with transformed FD data categorized by bank type.
*/
const transformBankData = (rawData) => {
    const categorizedData = {
        top20: [], // All fetched banks
        public: [],
        private: [],
        smallfinance: [], // For Small Finance Banks
        postoffice: [], // Will remain empty if not provided by API
    };

    rawData.forEach((item) => {
        const bankData = {
            id: item.id, // Ensure there's an ID for unique keying
            name: item.bank,
            '6months_general': '', // Store general citizen rate for 6 months
            '6months_senior': '',  // Store senior citizen rate for 6 months
            '1year_general': '',
            '1year_senior': '',
            '2years_general': '',
            '2years_senior': '',
            '3years_general': '',
            '3years_senior': '',
            '5years_general': '',
            '5years_senior': '',
            '10years_general': '',
            '10years_senior': '',
            highest_general: '',     // Highest general citizen rate
            highest_senior: '',      // Highest senior citizen rate
            lastModified: null,
            checkedIn: item.is_checked === true || item.is_checked === 'True' || item.is_checked === 1,
            bankType: item.bank_type ? item.bank_type.toLowerCase() : 'other', // Default to 'other' if type is missing
            allTenors: item.tenors, // Store all raw tenors for detailed comparison
            // Add other fields needed for comparison modal later, if any
        };

        let maxGeneralRate = 0;
        let maxSeniorRate = 0; // Track highest senior rate
        const specificTenorRates = {}; // Store general citizen rates for specific tenors
        const specificSeniorTenorRates = {}; // Store senior citizen rates for specific tenors

        item.tenors.forEach((tenor) => {
            const general = parseFloat(tenor.general_citizen_rate);
            const senior = parseFloat(tenor.senior_citizen_rate);

            if (!isNaN(general) && general > maxGeneralRate) {
                maxGeneralRate = general;
            }
            if (!isNaN(senior) && senior > maxSeniorRate) { // Track highest senior rate
                maxSeniorRate = senior;
            }

            const t = String(tenor.tenor).toLowerCase();

            // Intelligent mapping for common tenor periods based on keywords
            // Ensure both general and senior rates are stored
            if (t.includes('6 months') || t.includes('180 days') || t.includes('210 days')) {
                if (!specificTenorRates['6months']) {
                    specificTenorRates['6months'] = general;
                    specificSeniorTenorRates['6months'] = senior;
                }
            }
            if (t.includes('1 year')) {
                specificTenorRates['1year'] = general;
                specificSeniorTenorRates['1year'] = senior;
            }
            if (t.includes('2 years')) {
                specificTenorRates['2years'] = general;
                specificSeniorTenorRates['2years'] = senior;
            }
            if (t.includes('3 years')) {
                specificTenorRates['3years'] = general;
                specificSeniorTenorRates['3years'] = senior;
            }
            if (t.includes('5 years')) {
                specificTenorRates['5years'] = general;
                specificSeniorTenorRates['5years'] = senior;
            }
            if (t.includes('10 years')) {
                specificTenorRates['10years'] = general;
                specificSeniorTenorRates['10years'] = senior;
            }
        });

        // Format and assign collected rates
        const formatRate = (rate) => (typeof rate === 'number' && !isNaN(rate)) ? `${rate.toFixed(2)}%` : '';

        // Assign formatted specific tenor rates
        bankData['6months_general'] = formatRate(specificTenorRates['6months']);
        bankData['6months_senior'] = formatRate(specificSeniorTenorRates['6months']);
        bankData['1year_general'] = formatRate(specificTenorRates['1year']);
        bankData['1year_senior'] = formatRate(specificSeniorTenorRates['1year']);
        bankData['2years_general'] = formatRate(specificTenorRates['2years']);
        bankData['2years_senior'] = formatRate(specificSeniorTenorRates['2years']);
        bankData['3years_general'] = formatRate(specificTenorRates['3years']);
        bankData['3years_senior'] = formatRate(specificSeniorTenorRates['3years']);
        bankData['5years_general'] = formatRate(specificTenorRates['5years']);
        bankData['5years_senior'] = formatRate(specificSeniorTenorRates['5years']);
        bankData['10years_general'] = formatRate(specificTenorRates['10years']);
        bankData['10years_senior'] = formatRate(specificSeniorTenorRates['10years']);

        bankData.highest_general = formatRate(maxGeneralRate);
        bankData.highest_senior = formatRate(maxSeniorRate); // Store highest senior rate

        // Handle last_modified for display
        if (item.last_modified) {
            const lastModifiedMoment = moment.utc(item.last_modified);
            bankData.lastModified = lastModifiedMoment.format('DD MMM YYYY');
        } else {
            bankData.lastModified = 'N/A';
        }

        // Add to main 'top20' list
        categorizedData.top20.push(bankData);

        // Categorize into specific bank types based on the 'bank_type' field from your API
        if (bankData.bankType === 'public') {
            categorizedData.public.push(bankData);
        } else if (bankData.bankType === 'private') {
            categorizedData.private.push(bankData);
        } else if (bankData.bankType === 'small finance') {
            categorizedData.smallfinance.push(bankData);
        } else if (bankData.bankType === 'post office') {
            categorizedData.postoffice.push(bankData);
        }
    });

    return categorizedData;
};

// --- Constants (Static data for Post Office, if not from API) ---

const BANK_DATA_STATIC = {
    postoffice: [
        // Added 'id' for consistent keying and comparison logic
        { id: 'po1', name: '1 Year FD (Post Office)', rate: '6.90%', lastModified: '13 Jul 2025', checkedIn: true, isPostOffice: true, allTenors: [{tenor: "1 Year", general_citizen_rate: 6.90, senior_citizen_rate: 6.90}] },
        { id: 'po2', name: '2 Years FD (Post Office)', rate: '7.00%', lastModified: '13 Jul 2025', checkedIn: true, isPostOffice: true, allTenors: [{tenor: "2 Years", general_citizen_rate: 7.00, senior_citizen_rate: 7.00}] },
        { id: 'po3', name: '3 Years FD (Post Office)', rate: '7.10%', lastModified: '01 Jun 2025', checkedIn: false, isPostOffice: true, allTenors: [{tenor: "3 Years", general_citizen_rate: 7.10, senior_citizen_rate: 7.10}] },
        { id: 'po4', name: '5 Years FD (Post Office)', rate: '7.50%', lastModified: '15 May 2025', checkedIn: false, isPostOffice: true, allTenors: [{tenor: "5 Years", general_citizen_rate: 7.50, senior_citizen_rate: 7.50}] }
    ]
};

const FD_TYPES = [
    {
        id: 'standard',
        name: 'Standard Fixed Deposit',
        icon: PiggyBank,
        description: 'Can be opened by Resident Indians, firms, companies, etc. Offers higher interest rates than savings accounts.',
        details: 'Standard FDs offer guaranteed returns and are suitable for all types of investors looking for safe investment options. Interest can be paid out periodically or compounded and paid at maturity.'
    },
    {
        id: 'tax-saving',
        name: 'Tax-Saving FD',
        icon: Percent,
        description: 'Allows tax deduction up to ₹1.5 lakh under Section 80C with a mandatory 5-year lock-in period.',
        details: 'Only available for Resident Individuals and Hindu Undivided Families (HUFs). The principal amount qualifies for tax deduction, but the interest earned is fully taxable as per your income tax slab.'
    }
];

const BENEFITS = [
    {
        icon: CheckCircle,
        title: 'Guaranteed Returns',
        description: 'Fixed interest rates remain the same till maturity, providing income certainty regardless of market fluctuations.'
    },
    {
        icon: ShieldCheck,
        title: 'Capital Protection',
        description: 'Deposits up to ₹5 lakh are insured under the Deposit Insurance and Credit Guarantee Corporation (DICGC) for scheduled banks, ensuring your capital is safe.'
    },
    {
        icon: Percent,
        title: 'Tax Benefits',
        description: 'Tax-saving FDs (5-year lock-in) offer tax deductions up to ₹1.5 lakh under Section 80C of the Income Tax Act.'
    },
    {
        icon: HandCoins,
        title: 'Loan Facility',
        description: 'You can use your FD as collateral to avail loans or secured credit cards, providing liquidity without breaking the deposit prematurely.'
    }
];

const FEATURES = [
    {
        icon: PiggyBank,
        title: 'Low Minimum Deposit',
        description: 'Start investing with amounts as low as ₹1,000, making FDs accessible to a wide range of investors.'
    },
    {
        icon: CalendarDays,
        title: 'Flexible Tenure',
        description: 'Choose a deposit tenure ranging from 7 days to 10 years, allowing you to align investments with your financial goals.'
    },
    {
        icon: TrendingUp,
        title: 'Multiple Payout Options',
        description: 'Opt for monthly, quarterly, half-yearly, yearly, or cumulative (at maturity) interest payout options based on your income needs.'
    },
    {
        icon: AlertCircle,
        title: 'Premature Withdrawal',
        description: 'While generally allowed, early withdrawal is usually subject to a penalty, which might reduce the interest rate earned.'
    }
];

const FAQS = [
    {
        q: 'Why should I invest in FD?',
        a: 'FDs offer a combination of guaranteed returns, capital protection (up to ₹5 lakh via DICGC), potential tax benefits (for tax-saving FDs), and the flexibility to be used as collateral for loans, making them a secure and versatile investment option.'
    },
    {
        q: 'What is the minimum deposit amount for FD?',
        a: 'The minimum deposit amount for an FD typically ranges from ₹1,000 to ₹10,000, depending on the bank and the type of FD. Some tax-saving FDs may allow deposits as low as ₹100.'
    },
    {
        q: 'Are Fixed Deposits taxable?',
        a: 'Yes, the interest earned on Fixed Deposits is taxable. It is added to your total income and taxed as per your applicable income tax slab. Banks also deduct TDS (Tax Deducted at Source) if the interest exceeds a certain limit (₹40,000 for general citizens, ₹50,000 for senior citizens in a financial year).'
    },
    {
        q: 'What is DICGC insurance for FDs?',
        a: 'DICGC (Deposit Insurance and Credit Guarantee Corporation) provides insurance cover for deposits in all commercial banks, including Small Finance Banks, up to a maximum of ₹5 lakh per depositor per bank. This means if a bank fails, your deposits up to ₹5 lakh are safe.'
    }
];

// --- Components ---

/**
 * Renders the header section of the FD information page.
 */
const Header = () => (
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                Fixed Deposit Guide 💰
            </h1>
            <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
                Everything you need to know about Fixed Deposits - rates, types, benefits, and how to invest.
            </p>
        </div>
    </header>
);

/**
 * Displays a table of current FD interest rates, with categories and search functionality.
 * @param {Object} props - Component props.
 * @param {Object} props.categorizedFdData - Dynamically fetched and categorized FD data.
 * @param {boolean} props.loading - Indicates if data is currently being loaded.
 * @param {Array} props.selectedBanks - Array of banks selected for comparison.
 * @param {Function} props.toggleCompareBank - Function to add/remove a bank from comparison.
 */
const InterestRatesTable = ({ categorizedFdData, loading, selectedBanks, toggleCompareBank }) => {
    const [selectedCategory, setSelectedCategory] = useState('top20');
    const [searchTerm, setSearchTerm] = useState('');

    const getSelectedData = () => {
        let data = categorizedFdData[selectedCategory] || [];
        if (selectedCategory === 'postoffice' && data.length === 0) {
            data = BANK_DATA_STATIC.postoffice;
        }
        return data;
    };

    const selectedData = getSelectedData();

    const filteredData = selectedData.filter((bank) =>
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

            {loading && selectedCategory === 'top20' ? (
                <div className="text-center py-8 text-gray-500">
                    <p className="animate-pulse">Loading bank data... ⏳</p>
                </div>
            ) : (
                <RatesTable
                    selectedCategory={selectedCategory}
                    data={filteredData}
                    selectedBanks={selectedBanks}
                    toggleCompareBank={toggleCompareBank}
                />
            )}
        </div>
    );
};

/**
 * Allows selecting different categories of banks for the rates table.
 */
const CategorySelector = ({ selectedCategory, setSelectedCategory }) => (
    <div className="flex flex-wrap gap-2">
        {[
            { id: 'top20', name: 'Top Banks', icon: TrendingUp },
            { id: 'public', name: 'Public Sector', icon: Building },
            { id: 'private', name: 'Private Sector', icon: Banknote },
            { id: 'smallfinance', name: 'Small Finance', icon: Users },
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

/**
 * Search input for filtering banks in the rates table.
 */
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

/**
 * Renders the actual table of interest rates.
 */
const RatesTable = ({ selectedCategory, data, selectedBanks, toggleCompareBank }) => {
    const [activeTenorDisplay, setActiveTenorDisplay] = useState(null);

    const handleTenorClick = (bankName, tenorKey) => {
        // For Post Office, tenor buttons are not applicable in this view.
        if (selectedCategory === 'postoffice') return;

        if (activeTenorDisplay && activeTenorDisplay.bankName === bankName && activeTenorDisplay.tenor === tenorKey) {
            setActiveTenorDisplay(null);
        } else {
            setActiveTenorDisplay({ bankName, tenor: tenorKey });
        }
    };

    const getDisplayedGeneralRate = (bank) => {
        // For Post Office, display the 'rate' property as general/senior rates are often the same or simplified
        if (bank.isPostOffice) {
            return bank.rate || '-';
        }
        if (activeTenorDisplay && activeTenorDisplay.bankName === bank.name) {
            return bank[`${activeTenorDisplay.tenor}_general`] || '-';
        }
        return bank.highest_general || '-';
    };

    const getDisplayedSeniorRate = (bank) => {
        // For Post Office, display the 'rate' property
        if (bank.isPostOffice) {
            return bank.rate || '-'; // Assuming post office rates are general for both
        }
        if (activeTenorDisplay && activeTenorDisplay.bankName === bank.name) {
            return bank[`${activeTenorDisplay.tenor}_senior`] || '-';
        }
        return bank.highest_senior || '-';
    };

    const getDisplayedRateLabel = (bank) => {
        // For Post Office, the rate label can be simplified
        if (bank.isPostOffice) {
            return 'Interest Rate';
        }
        if (activeTenorDisplay && activeTenorDisplay.bankName === bank.name) {
            const labelMap = {
                '6months': '6 Mths',
                '1year': '1 Yr',
                '2years': '2 Yrs',
                '3years': '3 Yrs',
                '5years': '5 Yrs',
                '10years': '10 Yrs',
            };
            return labelMap[activeTenorDisplay.tenor] || activeTenorDisplay.tenor;
        }
        return 'Highest Rate';
    };

    const tenors = ['6months', '1year', '2years', '3years', '5years', '10years'];

    return (
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-teal-50 to-blue-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Bank Name</th>
                        {/* Always include Tenor and two rate columns */}
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {selectedCategory === 'postoffice' ? 'Interest Rate' : `${getDisplayedRateLabel(data[0])} (General) (%)`}
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {selectedCategory === 'postoffice' ? 'Interest Rate (Senior)' : `${getDisplayedRateLabel(data[0])} (Senior) (%)`}
                        </th>
                        <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-40">Tenors</th> {/* Always show Tenors */}
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Last Modified</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Checked In</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Compare</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {data.length > 0 ? (
                        data.map((bank) => {
                            const isSelectedForComparison = selectedBanks.some(b => b.id === bank.id);
                            const compareButtonDisabled = selectedBanks.length >= 2 && !isSelectedForComparison;

                            return (
                                <tr key={bank.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">{bank.name}</td>

                                    {/* Display General Citizen Rate */}
                                    <td className="px-4 py-3 whitespace-nowrap text-teal-600 font-semibold">
                                        {getDisplayedGeneralRate(bank)}
                                    </td>
                                    {/* Display Senior Citizen Rate */}
                                    <td className="px-4 py-3 whitespace-nowrap text-green-600 font-semibold">
                                        {getDisplayedSeniorRate(bank)}
                                    </td>

                                    {/* Tenor Buttons Column - Only interactive for non-Post Office */}
                                    <td className="px-2 py-3">
                                        {bank.isPostOffice ? (
                                            <div className="text-gray-500 text-sm">
                                                {bank.allTenors && bank.allTenors.length > 0 ? bank.allTenors[0].tenor : 'N/A'}
                                            </div>
                                        ) : (
                                            <div className="flex flex-wrap gap-1 justify-center">
                                                {tenors.map(tenorKey => (
                                                    <button
                                                        key={`${bank.name}-${tenorKey}`}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleTenorClick(bank.name, tenorKey);
                                                        }}
                                                        className={`px-2 py-1 text-xs rounded transition-colors duration-200
                                                            ${activeTenorDisplay && activeTenorDisplay.bankName === bank.name && activeTenorDisplay.tenor === tenorKey
                                                                ? 'bg-blue-600 text-white shadow'
                                                                : 'bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700'
                                                            }`}
                                                    >
                                                        {tenorKey.replace('months', ' M').replace('years', ' Y').replace('year', ' Y')}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-gray-700 flex items-center">
                                        <Clock className="w-4 h-4 mr-1 text-gray-500" />
                                        {bank.lastModified || 'N/A'}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        {bank.checkedIn ? (
                                            <CheckSquare className="w-5 h-5 text-green-500 mx-auto" title="Data is checked in" />
                                        ) : (
                                            <XSquare className="w-5 h-5 text-red-500 mx-auto" title="Data is NOT checked in" />
                                        )}
                                    </td>
                                    {/* Compare Button Column - Modified */}
                                    <td className="px-4 py-3 whitespace-nowrap text-center">
                                        <button
                                            onClick={() => toggleCompareBank(bank)}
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
                        })
                    ) : (
                        <tr>
                            <td colSpan={7} className="text-center py-4 text-gray-500">
                                No banks found for your search. 😔
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

// --- New Comparison Table Component (Sticky Bottom Bar) ---

/**
 * Displays a sticky comparison bar at the bottom with selected banks.
 * Triggers a modal for detailed comparison when 2 banks are selected.
 * @param {Object} props - Component props.
 * @param {Array} props.selectedBanks - Array of banks selected for comparison.
 * @param {Function} props.toggleCompareBank - Function to add/remove a bank from comparison.
 * @param {Function} props.clearAllComparisons - Function to clear all selected banks.
 * @param {Function} props.onShowModal - Function to show the detailed comparison modal.
 */
const ComparisonStickyBar = ({ selectedBanks, toggleCompareBank, clearAllComparisons, onShowModal }) => {
    if (selectedBanks.length === 0) {
        return null; // Don't render if no banks are selected
    }

    const disableCompareButton = selectedBanks.length < 2;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4 flex items-center justify-between z-40">
            <div className="flex items-center space-x-3">
                <span className="text-gray-700 font-medium text-sm">Selected for Comparison ({selectedBanks.length}/2):</span>
                {selectedBanks.map(bank => (
                    <span key={bank.id || bank.name} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-800">
                        {/* Assuming bank objects now have an `id` or `name` for a key */}
                        {bank.name}
                        <button
                            onClick={() => toggleCompareBank(bank)}
                            className="ml-1 text-blue-600 hover:text-blue-900"
                            aria-label={`Remove ${bank.name}`}
                        >
                            <XCircle className="w-3 h-3" />
                        </button>
                    </span>
                ))}
            </div>
            <div className="flex space-x-2">
                <button
                    onClick={clearAllComparisons}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                    Clear All
                </button>
                <button
                    onClick={onShowModal}
                    disabled={disableCompareButton}
                    className={`px-4 py-2 rounded text-sm font-medium transition-colors duration-200
                        ${!disableCompareButton
                            ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:opacity-90'
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        }`}
                >
                    Compare ({selectedBanks.length}/2)
                </button>
            </div>
        </div>
    );
};

// --- Detailed Bank Comparison Modal (Placeholder) ---

const BankComparisonModal = ({ banks, onClose }) => {
    if (banks.length === 0) return null;

    // Helper to format months into years/months for display - not directly used by this modal, but good to keep if needed
    const formatMonthsToYearsMonths = (months) => {
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;
        if (years > 0 && remainingMonths > 0) return `${years}Y ${remainingMonths}M`;
        if (years > 0) return `${years} Years`;
        return `${remainingMonths} Months`;
    };

    const formatRate = (rate) => (typeof rate === 'number' && !isNaN(rate)) ? `${rate.toFixed(2)}%` : '-';

    // Collect all unique tenors from the selected banks
    const allTenors = Array.from(new Set(
        banks.flatMap(bank => bank.allTenors.map(t => t.tenor))
    )).sort((a, b) => {
        // Simple sorting logic for tenors (e.g., "1 Year" comes before "2 Years")
        const parseDuration = (s) => {
            const num = parseFloat(s);
            if (isNaN(num)) return 0;

            if (s.toLowerCase().includes('day')) return num;
            if (s.toLowerCase().includes('month') || s.toLowerCase().includes('mth')) return num * 30;
            if (s.toLowerCase().includes('year') || s.toLowerCase().includes('yr')) return num * 365;
            return 0;
        };
        return parseDuration(a) - parseDuration(b);
    });

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative h-[90vh] overflow-y-auto">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition-colors"
                    aria-label="Close comparison"
                >
                    <XCircle className="w-6 h-6" />
                </button>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 text-center">Detailed Bank Comparison</h2>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100">
                                <th rowSpan="2" className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Tenor</th>
                                {banks.map((bank, index) => (
                                    <th colSpan="2" key={bank.id || bank.name} className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b border-gray-200">
                                        {bank.name}
                                        <div className="text-gray-500 text-[10px] normal-case">Last Modified: {bank.lastModified}</div>
                                    </th>
                                ))}
                            </tr>
                            <tr className="bg-gray-100">
                                {banks.map(bank => (
                                    <React.Fragment key={`${bank.id || bank.name}-subheaders`}>
                                        <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 border-b border-gray-200">General</th>
                                        <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 border-b border-gray-200">Senior</th>
                                    </React.Fragment>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {allTenors.map(tenor => (
                                <tr key={tenor} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800">{tenor}</td>
                                    {banks.map(bank => {
                                        const tenorData = bank.allTenors.find(t => t.tenor === tenor);
                                        const generalRate = tenorData ? parseFloat(tenorData.general_citizen_rate) : NaN;
                                        const seniorRate = tenorData ? parseFloat(tenorData.senior_citizen_rate) : NaN;
                                        return (
                                            <React.Fragment key={`${bank.id || bank.name}-${tenor}`}>
                                                <td className="px-4 py-3 text-center text-teal-600 font-semibold">
                                                    {formatRate(generalRate)}
                                                </td>
                                                <td className="px-4 py-3 text-center text-green-600 font-semibold">
                                                    {formatRate(seniorRate)}
                                                </td>
                                            </React.Fragment>
                                        );
                                    })}
                                </tr>
                            ))}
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

// --- Other Components (No changes) ---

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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Benefits of Fixed Deposits</h2>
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

// --- Main Page Component ---

export default function FDInfoPage() {
    const [categorizedFdData, setCategorizedFdData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); // Added error state from 'main' branch
    const [selectedBanksForComparison, setSelectedBanksForComparison] = useState([]);
    const [showComparisonModal, setShowComparisonModal] = useState(false);

    // Using process.env.NEXT_PUBLIC_API_BASE_URL as per the previous full code,
    // but if BASE_URL is meant to be a direct string here, keep it.
    // Given the previous code had process.env.NEXT_PUBLIC_API_BASE_URL, I'll use that.
    // If you intend to use the local one 'http://127.0.0.1:8000/fds/', replace it back.
    // For consistency with the full code you provided earlier, I'll assume it means to use the env variable.
    const API_ENDPOINT = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/fd/all`; // This path was in your original, full code.

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true); // From 'main'
            setError(null);   // From 'main'
            try {
                // Resolved line: Use the defined API_ENDPOINT for fetch
                const response = await fetch(API_ENDPOINT);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                // Assuming transformBankData is defined elsewhere in your file as in your first snippet
                const transformed = transformBankData(data);
                setCategorizedFdData(transformed);
            } catch (error) {
                console.error("Failed to fetch FD data:", error);
                setError("Failed to load FD data. Please try again later."); // Set error state
                // Optionally set fallback data, e.g., from BANK_DATA_STATIC if available
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [API_ENDPOINT]);

    // Function to add or remove a bank from comparison
    const toggleCompareBank = (bankToToggle) => {
        setSelectedBanksForComparison((prevSelected) => {
            const isAlreadySelected = prevSelected.some(b => b.id === bankToToggle.id);

            if (isAlreadySelected) {
                return prevSelected.filter(b => b.id !== bankToToggle.id);
            } else {
                if (prevSelected.length < 2) {
                    return [...prevSelected, bankToToggle];
                }
            }
            return prevSelected; // If 2 are already selected and this isn't one of them, do nothing
        });
    };

    // Function to clear all selected banks
    const clearAllComparisons = () => {
        setSelectedBanksForComparison([]);
        setShowComparisonModal(false); // Close modal if open
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
            <Header />
            <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
                <InterestRatesTable
                    categorizedFdData={categorizedFdData}
                    loading={loading}
                    selectedBanks={selectedBanksForComparison}
                    toggleCompareBank={toggleCompareBank}
                />
                <TypesOfFD />
                <BenefitsAndFeatures />
                <FAQSection />
            </main>

            {/* Sticky Comparison Bar at the bottom */}
            <ComparisonStickyBar
                selectedBanks={selectedBanksForComparison}
                toggleCompareBank={toggleCompareBank} // Allow removing from the bar
                clearAllComparisons={clearAllComparisons}
                onShowModal={() => setShowComparisonModal(true)}
            />

            {/* Detailed Comparison Modal */}
            {showComparisonModal && selectedBanksForComparison.length === 2 && (
                <BankComparisonModal
                    banks={selectedBanksForComparison}
                    onClose={() => setShowComparisonModal(false)}
                />
            )}
        </div>
    );
}