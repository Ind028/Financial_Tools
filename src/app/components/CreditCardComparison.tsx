"use client";
import LoadingSpinner from '@/components/ui/Loading';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { useState, useRef, useEffect } from "react";
import { useQuery } from '@tanstack/react-query';
import { fetchCards } from '@/lib/api';
type Card = {
  id: number;
  name: string;
  issuer: string;
  annualFee: string;
  rewards: string;
  eligibility: string;
  benefits: string[];
  image?: string;
  rating?: number;
  highlightFeature?: string;
  processingFee?: string;
  interestRate?: string;
  creditLimit?: string;
  cardNetwork?: string;
  cardType?: string;
  joiningFee?: string;
  cashback?: string;
  minAge?: number;
};
const FEATURES = [
  { key: "issuer", label: "Bank/Issuer" },
  { key: "annualFee", label: "Annual Fee" },
  { key: "processingFee", label: "Processing Fee" },
  { key: "interestRate", label: "Interest Rate" },
  { key: "creditLimit", label: "Credit Limit" },
  { key: "rewards", label: "Reward Rate" },
  { key: "eligibility", label: "Eligibility" },
  { key: "benefits", label: "Key Benefits" },
];
function getCardNameFromURL(url: string): string {
  try {
    const parts = url.split('/');
    const filename = parts.filter(Boolean).pop(); // handles trailing slashes
    if (!filename) return 'Unnamed Card';

    const decoded = decodeURIComponent(filename);
    const withoutExtension = decoded.replace(/\.(jpg|jpeg|png|webp)$/i, '');

    // Split by common delimiters and capitalize
    const name = withoutExtension
      .split(/[-_]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
      .trim();

    return name || 'Unnamed Card';
  } catch (err) {
    return 'Unnamed Card';
  }
}


function transformCard(cardFromApi: any): Card {
  const imageUrl = cardFromApi.image;
  const nameFromImage = imageUrl ? getCardNameFromURL(imageUrl) : '';
  return {
    id: cardFromApi.id,
    name: cardFromApi.name || nameFromImage || "Unnamed Card",
    issuer: cardFromApi.issuer || cardFromApi.issuing_bank_name || "Unknown Issuer",
    annualFee: cardFromApi.annual_fee?.toString() || "N/A",
    rewards: cardFromApi.base_reward_rate || "N/A",
    eligibility: cardFromApi.employment_status || "N/A",
    benefits: cardFromApi.other || [],
    image: cardFromApi.image,
    rating: cardFromApi.rating || 4, // fallback
    highlightFeature: cardFromApi.comments_and_description || "",
    processingFee: cardFromApi.cash_withdrawal_fee || "",
    interestRate: cardFromApi.interest_rate_apr?.toString() || "",
    creditLimit: cardFromApi.reward_cap || "",
    cardNetwork: cardFromApi.card_network,
    cardType: cardFromApi.card_type,
    joiningFee: cardFromApi.joining_fee?.toString(),
    cashback: cardFromApi.online_spends_reward || "",
    minAge: cardFromApi.minimum_age || 18,
  };
}


export default function CreditCardComparison() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filters, setFilters] = useState<Record<string, string>>({
    issuer: "",
    cardNetwork: "",
    cardType: "",
    annualFee: "",
    minAge: "",
    cashback: ""
  });
  // const [CARDS, setCARDS] = useState<Card[]>([]);
  // const [error, setError] = useState<string | null>(null);
  // const [loading, setLoading] = useState<boolean>(true);

  // useEffect(() => {
  //   const fetchCards = async () => {
  //     try {
  //       const res = await fetch("https://jx9w6qs8-8000.inc1.devtunnels.ms/credit-card");
  //       console.log("✅ Response object:", res);
  //       if (!res.ok) {
  //         throw new Error(`Failed to fetch: ${res.statusText}`);
  //       }
  //       const data: Card[] = await res.json();
  //       console.log("Fetched Cards:", data);
  //       const transformedCards = data.map(transformCard); // ✅ use the function
  //       console.log("Fetched Cards:", transformedCards);
  //       setCARDS(transformedCards);
  //       // setCARDS(data);
  //     } catch (err: any) {
  //       console.error("Error fetching cards:", err.message);
  //       setError(err.message || "Unknown error");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchCards();
  // }, []);
  const {
    data: rawCards,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["credit-cards"],
    queryFn: fetchCards,
  });

  // ✅ Transform data
  const CARDS: Card[] = rawCards?.map(transformCard) ?? [];



  const toggleCard = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: number) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  const maxCompare = 3;

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value
    }));
  };

  const filteredCards = CARDS.filter((card) => {
    let categoryMatch = true;
    if (filterCategory === "premium") {
      categoryMatch = parseInt(card.annualFee.replace(/[₹,]/g, "")) > 2000;
    } else if (filterCategory === "entry") {
      categoryMatch = parseInt(card.annualFee.replace(/[₹,]/g, "")) <= 1000;
    } else if (filterCategory === "travel") {
      categoryMatch = card.highlightFeature?.includes("Travel") ||
        card.benefits.some((b) => b.toLowerCase().includes("travel") || b.toLowerCase().includes("lounge"));
    }

    const searchMatch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.issuer.toLowerCase().includes(searchQuery.toLowerCase());

    const issuerMatch = !filters.issuer || card.issuer === filters.issuer;
    const networkMatch = !filters.cardNetwork || card.cardNetwork === filters.cardNetwork;
    const typeMatch = !filters.cardType || card.cardType === filters.cardType;
    const ageMatch = !filters.minAge || (card.minAge && card.minAge >= parseInt(filters.minAge));
    const cashbackMatch = !filters.cashback || (card.cashback && card.cashback.includes(filters.cashback));

    let feeMatch = true;
    if (filters.annualFee === "low") {
      feeMatch = parseInt(card.annualFee.replace(/[₹,]/g, "")) <= 1000;
    } else if (filters.annualFee === "medium") {
      feeMatch = parseInt(card.annualFee.replace(/[₹,]/g, "")) > 1000 && parseInt(card.annualFee.replace(/[₹,]/g, "")) <= 5000;
    } else if (filters.annualFee === "high") {
      feeMatch = parseInt(card.annualFee.replace(/[₹,]/g, "")) > 5000;
    }

    return categoryMatch && searchMatch && issuerMatch && networkMatch && typeMatch && ageMatch && cashbackMatch && feeMatch;
  });

  const selectedCards = CARDS.filter((card) => selectedIds.includes(card.id));

  const clearAll = () => {
    setSelectedIds([]);
    setFilters({
      issuer: "",
      cardNetwork: "",
      cardType: "",
      annualFee: "",
      minAge: "",
      cashback: ""
    });
    setSearchQuery("");
    setFilterCategory("all");
  };

  const issuers = [...new Set(CARDS.map((card) => card.issuer))];
  const cardNetworks = [...new Set(CARDS.map((card) => card.cardNetwork).filter(Boolean))];
  const cardTypes = [...new Set(CARDS.map((card) => card.cardType).filter(Boolean))];

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i + 10} className="text-gray-300">☆</span>);
    }
    return stars;
  };

  // Ref for comparison section
  const comparisonRef = useRef<HTMLDivElement>(null);

  const handleSeeComparison = () => {
    if (comparisonRef.current) {
      comparisonRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            Compare Credit Cards
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Find the perfect credit card by comparing features, rewards, and benefits
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-3">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              id="search"
              placeholder="Search by card name or issuer..."
              className="block w-full pl-10 pr-3 py-4 border border-gray-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-lg text-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-md p-6 border border-gray-100">

          {/* Search Bar */}


          {/* Filter Dropdowns */}
          <div className="space-y-4">
            {/* Quick Filters */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-gray-800 tracking-wide">Filters</h3>
              <button
                onClick={clearAll}
                className="text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline"
              >
                CLEAR ALL
              </button>
            </div>


            {/* Card Categories Section */}
            <div className="border-t border-gray-200 pt-4 mt-4"></div>
            <div className="flex flex-wrap gap-6 items-start">
              {/* Card Types Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>CARD TYPES</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pl-2">
                        <div className="space-y-2">
                          {[
                            { key: "all", label: "All Cards" },
                            { key: "premium", label: "Premium Cards" },
                            { key: "entry", label: "Entry Level" },
                            { key: "travel", label: "Travel Cards" }
                          ].map(filter => (
                            <div key={filter.key} className="flex items-center">
                              <input
                                type="radio"
                                id={`filter-${filter.key}`}
                                name="category-filter"
                                checked={filterCategory === filter.key}
                                onChange={() => setFilterCategory(filter.key)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`filter-${filter.key}`} className="ml-2 text-sm text-black">
                                {filter.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Bank/Issuer */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>BANK/ISSUER</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {issuers.map(issuer => (
                            <div key={issuer} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`issuer-${issuer}`}
                                checked={filters.issuer === issuer}
                                onChange={() => handleFilterChange("issuer", filters.issuer === issuer ? "" : issuer)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`issuer-${issuer}`} className="ml-2 text-sm text-gray-800">
                                {issuer}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>
              {/* Card Network */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>CARD NETWORK</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {cardNetworks.map(network => (
                            <div key={network} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`network-${network}`}
                                checked={filters.cardNetwork === network}
                                onChange={(e) => handleFilterChange("cardNetwork", e.target.checked ? network : null)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`network-${network}`} className="ml-2 text-sm text-gray-800">
                                {network}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Annual Fee */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>ANNUAL FEE</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Fee" },
                            { value: "low", label: "Low (≤ ₹1000)" },
                            { value: "medium", label: "Medium (₹1001 - ₹5000)" },
                            { value: "high", label: "High (> ₹5000)" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`fee-${option.value}`}
                                name="annual-fee"
                                checked={filters.annualFee === option.value}
                                onChange={() => handleFilterChange("annualFee", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`fee-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Cashback */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>CASHBACK</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Cashback" },
                            { value: "1%", label: "1% or more" },
                            { value: "2%", label: "2% or more" },
                            { value: "5%", label: "5% or more" },
                            { value: "10%", label: "10% or more" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`cashback-${option.value}`}
                                name="cashback"
                                checked={filters.cashback === option.value}
                                onChange={() => handleFilterChange("cashback", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`cashback-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Age Filter */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>AGE</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Age" },
                            { value: "18-25", label: "18-25" },
                            { value: "26-35", label: "26-35" },
                            { value: "36-45", label: "36-45" },
                            { value: "46+", label: "46 and above" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`age-${option.value}`}
                                name="age"
                                checked={filters.age === option.value}
                                onChange={() => handleFilterChange("age", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`age-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Eligibility Filter */}
              <div className="flex flex-col">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                        <span>ELIGIBILITY</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Eligibility" },
                            { value: "employed", label: "Employed" },
                            { value: "self-employed", label: "Self-Employed" },
                            { value: "student", label: "Student" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`eligibility-${option.value}`}
                                name="eligibility"
                                checked={filters.eligibility === option.value}
                                onChange={() => handleFilterChange("eligibility", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`eligibility-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>
            </div>
          </div>

        </div>
        {/* Cards Grid */}
        {isLoading ? (
          <LoadingSpinner label="Loading credit cards..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {filteredCards.map((card) => (
              <article
                key={card.id}
                className={`bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden text-sm ${selectedIds.includes(card.id)
                  ? "ring-2 ring-blue-300"
                  : ""
                  }`}
              >
                {/* Header Image Section */}
                <div className="relative w-full h-28 bg-gradient-to-r from-blue-50 to-purple-50 flex items-center justify-center">
                  <img
                    src={card.image}
                    alt={`${card.name} image`}
                    className="h-20 object-contain"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white text-[10px] font-semibold shadow-sm">
                    {card.issuer}
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4 space-y-2 border-b border-gray-100">
                  {card.highlightFeature && (
                    <div className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                      {card.highlightFeature}
                    </div>
                  )}

                  <h2 className="text-base font-semibold text-gray-800 leading-snug">{card.name}</h2>

                  {card.rating && (
                    <div className="flex items-center gap-2">
                      <div className="flex">{renderStars(card.rating)}</div>
                      <span className="text-gray-600 text-xs font-medium">{card.rating}</span>
                    </div>
                  )}
                </div>

                {/* Summary Info */}
                <div className="px-4 py-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Annual Fee:</span>
                    <span className="font-semibold text-gray-800">{card.annualFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Credit Limit:</span>
                    <span className="font-semibold text-gray-800">{card.creditLimit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Eligibility:</span>
                    <span className="text-gray-700">{card.eligibility}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Rewards:</span>
                    <span className="text-gray-700">{card.rewards}</span>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="px-4 pb-3">
                  <button
                    onClick={() => toggleExpand(card.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                    aria-expanded={expandedCard === card.id}
                    aria-controls={`card-details-${card.id}`}
                  >
                    {expandedCard === card.id ? "Hide Details" : "View Details"}
                    <span className={`transform transition-transform ${expandedCard === card.id ? 'rotate-180' : ''}`}>▼</span>
                  </button>

                  {expandedCard === card.id && (
                    <div id={`card-details-${card.id}`} className="mt-3 pt-3 space-y-2 border-t border-gray-100 text-sm text-gray-700">
                      <div><strong>Processing Fee:</strong> {card.processingFee}</div>
                      <div><strong>Interest Rate:</strong> {card.interestRate}</div>
                      <div><strong>Card Network:</strong> {card.cardNetwork}</div>
                      <div><strong>Cashback:</strong> {card.cashback || "N/A"}</div>
                      <div>
                        <strong>Key Benefits:</strong>
                        <ul className="mt-1 list-disc list-inside space-y-1">
                          {card.benefits.map((benefit, idx) => (
                            <li key={idx}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Compare Button */}
                <div className="px-4 pb-4 pt-2">
                  <button
                    onClick={() => toggleCard(card.id)}
                    disabled={selectedIds.length >= maxCompare && !selectedIds.includes(card.id)}
                    className={`w-full py-2 rounded-lg font-medium transition-all duration-200 ${selectedIds.includes(card.id)
                      ? "bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700"
                      : selectedIds.length >= maxCompare
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                      }`}
                  >
                    {selectedIds.includes(card.id) ? "Remove from Comparison" : "Add to Compare"}
                  </button>
                </div>
              </article>

            ))}
          </div>)}

        {/* Empty State when no cards match filters */}
        {filteredCards.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                No Cards Found
              </h3>
              <p className="text-gray-600 mb-4">
                We couldn't find any cards matching your current filters. Try adjusting your search criteria.
              </p>
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {selectedCards.length > 0 && (
          <section aria-labelledby="comparison-results" className="mb-10" ref={comparisonRef}>
      {/* Floating See Comparison Button */}
      {selectedCards.length >= 2 && (
        <button
          onClick={handleSeeComparison}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center gap-2 animate-bounce"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          See Comparison
        </button>
      )}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white p-3">
                <h2 id="comparison-results" className="text-2xl font-bold">
                  Side-by-Side Comparison
                </h2>
                <p className="text-blue-100 mt-1">Compare selected cards feature by feature</p>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <caption className="sr-only">Credit card comparison table</caption>
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-4 text-left font-bold text-gray-800 border-r border-gray-200">
                        Features
                      </th>
                      {selectedCards.map((card) => (
                        <th
                          key={card.id}
                          className="p-4 text-center font-bold text-gray-800 border-r border-gray-200 last:border-r-0"
                          scope="col"
                        >
                          <div className="space-y-1">
                            <div className="font-bold text-lg">{card.name}</div>
                            {card.rating && (
                              <div className="flex justify-center items-center gap-1">
                                <div className="flex text-sm">{renderStars(card.rating)}</div>
                                <span className="text-gray-700 text-sm">{card.rating}</span>
                              </div>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {FEATURES.map((feature, index) => (
                      <tr key={feature.key} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <th scope="row" className="p-4 font-semibold text-gray-800 text-left border-r border-gray-200">
                          {feature.label}
                        </th>
                        {selectedCards.map((card) => (
                          <td key={`${card.id}-${feature.key}`} className="p-4 text-center border-r border-gray-200 last:border-r-0">
                            {feature.key === 'benefits' ? (
                              <div className="space-y-1">
                                {card.benefits.map((benefit, idx) => (
                                  <div key={idx} className="flex items-center justify-center gap-2">
                                    <span className="text-green-500 text-sm">✓</span>
                                    <span className="text-gray-800 text-sm">{benefit}</span>
                                  </div>
                                ))}
                              </div>
                            ) : feature.key === 'annualFee' ? (
                              <span className="font-bold text-gray-800 text-lg">
                                {card[feature.key as keyof Card] as string}
                              </span>
                            ) : (
                              <span className="text-gray-800">
                                {card[feature.key as keyof Card] as string}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
        {/* Empty State for comparison */}
        {selectedCards.length === 0 && filteredCards.length > 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">💳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Start Your Comparison
              </h3>
              <p className="text-gray-600 mb-4">
                Select 2 or more credit cards to compare their features, benefits, and find the best match for your needs.
              </p>
              <div className="text-sm text-gray-500">
                {filteredCards.length} cards available for selection
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}