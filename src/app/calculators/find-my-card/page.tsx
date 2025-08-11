"use client";

import React, { useState } from 'react';
import { 
  CreditCard, Star, Shield, Plane, Coffee, Car, Film, Wallet, Home, Phone, 
  ArrowRight, Search, Calculator, User, DollarSign, ShoppingBag, Fuel, MapPin, 
  Gamepad2, Smartphone, Zap, Baby, PiggyBank, Globe, Award, Tv, Check, X, 
  BarChart3, ArrowUpDown 
} from 'lucide-react';

const CreditCardRecommender = () => {
  const [formData, setFormData] = useState({
    age: '',
    monthly_income: '',
    employment_status: '',
    credit_score: '',
    international_traveller: '',
    spend_pattern: '',
    likes_lounge_access: '',
    wants_fuel_benefits: '',
    movie_buff_or_ott_user: '',
    dines_out_often: '',
    wants_emi_feature: '',
    wallet_user: '',
    frequent_rent_or_nps_user: '',
    interested_in_insurance: '',
    wants_concierge: '',
    monthly_grocery_spend: '',
    monthly_fuel_spend: '',
    monthly_dining_spend: '',
    monthly_online_shopping: '',
    monthly_utility_bills: '',
    travel_frequency: '',
    preferred_reward_type: '',
    card_usage_purpose: '',
    existing_cards_count: '',
    annual_income_range: '',
    city_tier: '',
    family_members: '',
    owns_vehicle: '',
    home_ownership: '',
    investment_experience: '',
    monthly_ott_spend: ''
  });

  const [recommendations, setRecommendations] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedCardsForComparison, setSelectedCardsForComparison] = useState([]);

  // Enhanced credit card data with detailed reward structure
  const creditCards = [
    {
      name: "Premium Rewards Card",
      bank: "HDFC Bank",
      type: "Premium",
      annual_fee: 5000,
      reward_rate: "2-5%",
      features: ["Airport Lounge Access", "International Travel Insurance", "Concierge Service", "Golf Benefits", "Hotel Upgrades"],
      best_for: ["International Travel", "Dining", "Online Shopping", "Premium Lifestyle"],
      min_income: 100000,
      min_age: 21,
      credit_score_req: 750,
      joining_bonus: 10000,
      annual_fee_waiver: "₹4L spend",
      rewards: {
        grocery: "2% cashback",
        fuel: "5% cashback up to ₹1000/month",
        dining: "5% cashback",
        online_shopping: "3% cashback",
        utility_bills: "1% cashback",
        ott_subscriptions: "10X reward points",
        international: "2X reward points"
      },
      special_benefits: {
        airport_lounge: "Domestic & International",
        travel_insurance: "Up to ₹1 Crore",
        concierge: "24/7 Concierge Service",
        golf: "Complimentary Golf rounds",
        hotel_upgrades: "Room upgrades at partner hotels"
      }
    },
    {
      name: "Cashback Supreme",
      bank: "SBI Cards",
      type: "Cashback",
      annual_fee: 0,
      reward_rate: "1-3%",
      features: ["Fuel Surcharge Waiver", "Movie Discounts", "Online Shopping Rewards", "Grocery Cashback"],
      best_for: ["Fuel", "Groceries", "Utilities", "Everyday Spending"],
      min_income: 50000,
      min_age: 18,
      credit_score_req: 650,
      joining_bonus: 2000,
      annual_fee_waiver: "Lifetime Free",
      rewards: {
        grocery: "5% cashback up to ₹2000/month",
        fuel: "1% cashback",
        dining: "2% cashback",
        online_shopping: "2% cashback",
        utility_bills: "3% cashback",
        ott_subscriptions: "2% cashback",
        international: "1% cashback"
      },
      special_benefits: {
        airport_lounge: "Not Available",
        travel_insurance: "Not Available",
        fuel_waiver: "1% fuel surcharge waiver",
        movie_discounts: "Buy 1 Get 1 movie tickets",
        welcome_vouchers: "₹2000 welcome vouchers"
      }
    },
    {
      name: "Travel Elite Card",
      bank: "ICICI Bank",
      type: "Travel",
      annual_fee: 3500,
      reward_rate: "3-10%",
      features: ["International Lounge Access", "Travel Insurance", "Hotel Discounts", "Air Miles", "Priority Check-in"],
      best_for: ["Travel", "Hotels", "Airlines", "International Transactions"],
      min_income: 75000,
      min_age: 21,
      credit_score_req: 700,
      joining_bonus: 7500,
      annual_fee_waiver: "₹2L spend",
      rewards: {
        grocery: "1% cashback",
        fuel: "2% cashback",
        dining: "3% cashback",
        online_shopping: "2% cashback",
        utility_bills: "1% cashback",
        ott_subscriptions: "5% cashback",
        international: "10% reward points on travel"
      },
      special_benefits: {
        airport_lounge: "International lounge access",
        travel_insurance: "Travel insurance up to ₹50L",
        hotel_discounts: "Up to 20% off on hotels",
        air_miles: "1 air mile per ₹100 spent",
        priority_checkin: "Priority check-in & boarding"
      }
    },
    {
      name: "Student First Card",
      bank: "Axis Bank",
      type: "Entry Level",
      annual_fee: 500,
      reward_rate: "1-2%",
      features: ["Low Annual Fee", "Fuel Benefits", "Online Rewards", "EMI Options"],
      best_for: ["Students", "First-time Users", "Basic Needs", "Building Credit"],
      min_income: 25000,
      min_age: 18,
      credit_score_req: 600,
      joining_bonus: 1000,
      annual_fee_waiver: "₹50K spend",
      rewards: {
        grocery: "1% cashback",
        fuel: "2% cashback up to ₹500/month",
        dining: "2% cashback",
        online_shopping: "3% cashback on Amazon/Flipkart",
        utility_bills: "1% cashback",
        ott_subscriptions: "1% cashback",
        international: "1% cashback"
      },
      special_benefits: {
        airport_lounge: "Not Available",
        travel_insurance: "Basic travel insurance",
        student_offers: "Student discount programs",
        emi_facility: "Easy EMI conversion",
        low_fee: "Low annual fee"
      }
    },
    {
      name: "Business Pro Card",
      bank: "HDFC Bank",
      type: "Business",
      annual_fee: 2500,
      reward_rate: "2-4%",
      features: ["Business Rewards", "Expense Management", "GST Benefits", "Airport Lounge", "Corporate Discounts"],
      best_for: ["Business Expenses", "GST Payments", "Corporate Travel", "Vendor Payments"],
      min_income: 80000,
      min_age: 21,
      credit_score_req: 720,
      joining_bonus: 5000,
      annual_fee_waiver: "₹3L spend",
      rewards: {
        grocery: "1% cashback",
        fuel: "3% cashback",
        dining: "2% cashback",
        online_shopping: "2% cashback",
        utility_bills: "4% cashback on business utilities",
        ott_subscriptions: "1% cashback",
        international: "2% cashback on business travel"
      },
      special_benefits: {
        airport_lounge: "Domestic lounge access",
        travel_insurance: "Business travel insurance",
        gst_benefits: "GST payment rewards",
        expense_management: "Monthly expense reports",
        corporate_discounts: "B2B platform discounts"
      }
    },
    {
      name: "Family Rewards Card",
      bank: "ICICI Bank",
      type: "Family",
      annual_fee: 1500,
      reward_rate: "1.5-3%",
      features: ["Family Add-on Cards", "Child Education Benefits", "Health Insurance", "Grocery Rewards"],
      best_for: ["Family Expenses", "Education", "Healthcare", "Groceries"],
      min_income: 60000,
      min_age: 25,
      credit_score_req: 680,
      joining_bonus: 3000,
      annual_fee_waiver: "₹1.5L spend",
      rewards: {
        grocery: "4% cashback up to ₹1500/month",
        fuel: "2% cashback",
        dining: "3% cashback",
        online_shopping: "2% cashback",
        utility_bills: "2% cashback",
        ott_subscriptions: "3% cashback",
        international: "1.5% cashback"
      },
      special_benefits: {
        airport_lounge: "2 complimentary visits/year",
        travel_insurance: "Family travel insurance",
        addon_cards: "Free family add-on cards",
        education_benefits: "Education loan discounts",
        health_insurance: "Complimentary health checkup"
      }
    }
  ];

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const generateRecommendations = () => {
    let scoredCards = creditCards.map(card => {
      let score = 0;
      
      const incomeValue = {
        'below-25k': 20000,
        '25k-50k': 37500,
        '50k-100k': 75000,
        '100k-200k': 150000,
        'above-200k': 250000
      }[formData.monthly_income] || 0;
      
      if (incomeValue >= card.min_income) score += 25;
      
      const ageValue = {
        '18-25': 22,
        '26-35': 30,
        '36-45': 40,
        '46-60': 53,
        '60+': 65
      }[formData.age] || 18;
      
      if (ageValue >= card.min_age) score += 15;
      
      const creditScoreValue = {
        'excellent': 780,
        'good': 725,
        'fair': 675,
        'poor': 625,
        'unknown': 650
      }[formData.credit_score] || 650;
      
      if (creditScoreValue >= card.credit_score_req) score += 25;
      
      if (formData.card_usage_purpose === 'business' && card.type === 'Business') score += 20;
      if (formData.card_usage_purpose === 'travel' && card.type === 'Travel') score += 20;
      if (formData.card_usage_purpose === 'cashback' && card.type === 'Cashback') score += 20;
      if (formData.card_usage_purpose === 'family' && card.type === 'Family') score += 20;
      if (formData.card_usage_purpose === 'premium' && card.type === 'Premium') score += 20;
      if (formData.card_usage_purpose === 'student' && card.type === 'Entry Level') score += 20;
      
      if (formData.monthly_grocery_spend === 'high' && card.features.some(f => f.includes('Grocery'))) score += 5;
      if (formData.monthly_fuel_spend === 'high' && card.features.some(f => f.includes('Fuel'))) score += 5;
      if (formData.monthly_dining_spend === 'high' && card.best_for.includes('Dining')) score += 5;
      
      if (formData.international_traveller === 'yes-frequent' && card.type === 'Travel') score += 10;
      if (formData.wants_fuel_benefits === 'yes' && card.features.some(f => f.includes('Fuel'))) score += 5;
      if (formData.likes_lounge_access === 'yes' && card.features.some(f => f.includes('Lounge'))) score += 5;
      
      return { ...card, score: Math.min(score, 100) };
    });
    
    const topCards = scoredCards
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .filter(card => card.score > 35);
    
    setRecommendations(topCards);
    setShowResults(true);
  };

  const resetForm = () => {
    setFormData({
      age: '', monthly_income: '', employment_status: '', credit_score: '',
      international_traveller: '', spend_pattern: '', likes_lounge_access: '',
      wants_fuel_benefits: '', movie_buff_or_ott_user: '', dines_out_often: '',
      wants_emi_feature: '', wallet_user: '', frequent_rent_or_nps_user: '',
      interested_in_insurance: '', wants_concierge: '', monthly_grocery_spend: '',
      monthly_fuel_spend: '', monthly_dining_spend: '', monthly_online_shopping: '',
      monthly_utility_bills: '', travel_frequency: '', preferred_reward_type: '',
      card_usage_purpose: '', existing_cards_count: '', annual_income_range: '',
      city_tier: '', family_members: '', owns_vehicle: '', home_ownership: '',
      investment_experience: '', monthly_ott_spend: ''
    });
    setRecommendations([]);
    setShowResults(false);
    setShowComparison(false);
    setSelectedCardsForComparison([]);
  };

  const isFormComplete = () => {
    const essentialFields = ['age', 'monthly_income', 'employment_status', 'credit_score', 'card_usage_purpose'];
    return essentialFields.every(field => formData[field]);
  };

  const toggleCardForComparison = (card) => {
    setSelectedCardsForComparison(prev => {
      const isSelected = prev.some(c => c.name === card.name);
      if (isSelected) {
        return prev.filter(c => c.name !== card.name);
      } else if (prev.length < 3) {
        return [...prev, card];
      }
      return prev;
    });
  };

  const showComparisonView = () => {
    if (selectedCardsForComparison.length >= 2) {
      setShowComparison(true);
    }
  };

  const getOttSpendingEstimate = () => {
    const spending = formData.monthly_ott_spend;
    if (!spending) return '';
    
    const estimates = {
      'low': 'Estimated: ₹200-500/month (Netflix Basic/Hotstar)',
      'medium': 'Estimated: ₹500-1,200/month (Multiple platforms)',
      'high': 'Estimated: ₹1,200-2,500/month (Premium subscriptions)',
      'very-high': 'Estimated: ₹2,500+/month (All major platforms + Premium)'
    };
    
    return estimates[spending] || '';
  };

  const Header = () => {
    return (
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Compare Credit Cards
            </h1>
          </div>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Find the perfect credit card by comparing features, rewards, and benefits
          </p>
        </div>
      </header>
    );
  };

  const ComparisonView = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
        <Header />

        <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Card Comparison
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Detailed comparison of your selected credit cards
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setShowComparison(false)}
                className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center"
              >
                <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
                Back to Results
              </button>
              <button 
                onClick={resetForm}
                className="text-gray-600 hover:text-gray-800 font-semibold"
              >
                Start Over
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="font-bold text-lg">Comparison Criteria</div>
                {selectedCardsForComparison.map((card, index) => (
                  <div key={index} className="text-center">
                    <div className="font-bold text-lg">{card.name}</div>
                    <div className="text-sm opacity-90">{card.bank}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Card Type</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {card.type}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Annual Fee</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-semibold text-green-700 ">
                      {card.annual_fee === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        <span>₹{card.annual_fee.toLocaleString()}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Joining Bonus</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-semibold text-gray-600">
                      ₹{card.joining_bonus.toLocaleString()}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3">
                  <div className="font-semibold text-gray-700">Fee Waiver</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center text-sm text-blue-600">
                      {card.annual_fee_waiver}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                Rewards & Cashback
              </h3>
              <div className="space-y-4 font-semibold text-gray-700">
                {[
                  { key: 'grocery', label: 'Grocery & Supermarkets', icon: ShoppingBag, color: 'text-green-600' },
                  { key: 'fuel', label: 'Fuel & Petrol', icon: Fuel, color: 'text-orange-600' },
                  { key: 'dining', label: 'Dining & Restaurants', icon: Coffee, color: 'text-amber-600' },
                  { key: 'online_shopping', label: 'Online Shopping', icon: Smartphone, color: 'text-blue-600' },
                  { key: 'utility_bills', label: 'Utility Bills', icon: Home, color: 'text-purple-600' },
                  { key: 'ott_subscriptions', label: 'OTT Subscriptions', icon: Film, color: 'text-red-600' },
                  { key: 'international', label: 'International Transactions', icon: Globe, color: 'text-teal-600' }
                ].map(({ key, label, icon: Icon, color }) => (
                  <div key={key} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                    <div className="font-semibold text-gray-700 flex items-center">
                      <Icon className={`w-4 h-4 mr-2 ${color}`} />
                      {label}
                    </div>
                    {selectedCardsForComparison.map((card, index) => (
                      <div key={index} className="text-center font-medium">
                        {card.rewards[key]}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-600" />
                Special Benefits
              </h3>
              <div className="space-y-4 font-semibold text-gray-700 ">
                {[
                  { key: 'airport_lounge', label: 'Airport Lounge Access', icon: Plane },
                  { key: 'travel_insurance', label: 'Travel Insurance', icon: Shield },
                  { key: 'fuel_waiver', label: 'Fuel Surcharge Waiver', icon: Fuel },
                  { key: 'movie_discounts', label: 'Movie & Entertainment', icon: Film },
                  { key: 'concierge', label: 'Concierge Service', icon: Phone }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                    <div className="font-semibold text-gray-700 flex items-center">
                      <Icon className="w-4 h-4 mr-2 text-blue-600" />
                      {label}
                    </div>
                    {selectedCardsForComparison.map((card, index) => (
                      <div key={index} className="text-center">
                        {card.special_benefits[key] ? (
                          <div className="flex items-center justify-center">
                            <Check className="w-4 h-4 text-green-600 mr-1" />
                            <span className="text-sm text-gray-600">{card.special_benefits[key]}</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <X className="w-4 h-4 text-red-500 mr-1" />
                            <span className="text-sm text-gray-500">Not Available</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2 text-gray-600" />
                Eligibility Requirements
              </h3>
              <div className="space-y-4 font-semibold text-gray-700 ">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Minimum Income</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      ₹{card.min_income.toLocaleString()}/month
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Minimum Age</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      {card.min_age} years
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3">
                  <div className="font-semibold text-gray-700">Credit Score Required</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      {card.credit_score_req}+
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  if (showComparison) {
    return <ComparisonView />;
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
        <Header />

        <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Your Personalized Recommendations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Based on your preferences, here are the best credit cards for you
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button 
                onClick={resetForm}
                className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center"
              >
                <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
                Start Over
              </button>
              {selectedCardsForComparison.length >= 2 && (
                <button
                  onClick={showComparisonView}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden text-sm ${selectedIds.includes(card.id)"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Compare Selected ({selectedCardsForComparison.length})
                </button>
              )}
            </div>
            {selectedCardsForComparison.length > 0 && (
              <div className="mt-4 text-sm text-gray-500">
                Select up to 3 cards to compare • {selectedCardsForComparison.length}/3 selected
              </div>
            )}
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-12 h-12 text-blue-600" />
              </div>
                           <h3 className="text-2xl font-bold text-gray-800 mb-3">No Perfect Match Found</h3>
              <p className="text-gray-600 mb-6">
                We couldn't find cards that match all your criteria perfectly. Try adjusting your preferences.
              </p>
              <button
                onClick={resetForm}
                className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {recommendations.map((card, index) => (
                <div 
                  key={index} 
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all duration-200 ${selectedCardsForComparison.some(c => c.name === card.name) ? 'border-blue-500 ring-2 ring-blue-200' : 'border-transparent'}`}
                >
                  <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold">{card.name}</h3>
                        <p className="text-blue-100 text-sm">{card.bank}</p>
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-lg px-2 py-1 text-xs font-semibold">
                        {card.type}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <div className="text-sm text-gray-700">Annual Fee</div>
                        <div className="text-lg font-bold text-gray-700">
                          {card.annual_fee === 0 ? 'FREE' : `₹${card.annual_fee}`}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Reward Rate</div>
                        <div className="text-lg font-bold text-green-600">{card.reward_rate}</div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-sm text-gray-500 mb-2">Best For</div>
                      <div className="flex flex-wrap gap-2">
                        {card.best_for.slice(0, 3).map((use, i) => (
                          <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <div className="text-sm text-gray-500 mb-2">Top Features</div>
                      <ul className="space-y-2">
                        {card.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button
                      onClick={() => toggleCardForComparison(card)}
                      className={`w-full py-2 rounded-lg font-medium flex items-center justify-center ${selectedCardsForComparison.some(c => c.name === card.name) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
                    >
                      {selectedCardsForComparison.some(c => c.name === card.name) ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Selected
                        </>
                      ) : (
                        <>
                          <ArrowUpDown className="w-4 h-4 mr-2" />
                          Compare
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">How We Selected These Cards</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Calculator className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Spending Analysis</h4>
                  <p className="text-gray-600 text-sm">
                    We matched cards with high rewards in categories where you spend the most.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-teal-100 p-3 rounded-lg mr-4">
                  <User className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Lifestyle Fit</h4>
                  <p className="text-gray-600 text-sm">
                    Cards were selected based on your travel habits, dining preferences, and lifestyle.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Eligibility</h4>
                  <p className="text-gray-600 text-sm">
                    We ensured recommended cards match your income, credit score, and other requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-5xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Find Your Perfect Credit Card
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Answer a few questions to get personalized credit card recommendations based on your spending patterns and preferences
            </p>
          </div>

          <form className="space-y-10">
            {/* Essential Information Section */}
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="w-6 h-6 mr-3 text-blue-600" />
                Essential Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-3">Your Age</label>
                  <select
                    value={formData.age}
                    onChange={(e) => updateFormData('age', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-blue-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select age range</option>
                    <option value="18-25">18-25 years</option>
                    <option value="26-35">26-35 years</option>
                    <option value="36-45">36-45 years</option>
                    <option value="46-60">46-60 years</option>
                    <option value="60+">60+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Monthly Income</label>
                  <select
                    value={formData.monthly_income}
                    onChange={(e) => updateFormData('monthly_income', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-blue-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select income range</option>
                    <option value="below-25k">Below ₹25,000</option>
                    <option value="25k-50k">₹25,000 - ₹50,000</option>
                    <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                    <option value="100k-200k">₹1,00,000 - ₹2,00,000</option>
                    <option value="above-200k">Above ₹2,00,000</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Employment Status</label>
                  <select
                    value={formData.employment_status}
                    onChange={(e) => updateFormData('employment_status', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select employment status</option>
                    <option value="salaried">Salaried Employee</option>
                    <option value="self-employed">Self Employed</option>
                    <option value="business">Business Owner</option>
                    <option value="student">Student</option>
                    <option value="retired">Retired</option>
                    <option value="homemaker">Homemaker</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Credit Score Range</label>
                  <select
                    value={formData.credit_score}
                    onChange={(e) => updateFormData('credit_score', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select credit score range</option>
                    <option value="excellent">Excellent (750+)</option>
                    <option value="good">Good (700-749)</option>
                    <option value="fair">Fair (650-699)</option>
                    <option value="poor">Poor (Below 650)</option>
                    <option value="unknown">Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className=" block font-bold text-gray-800 mb-3">Primary Card Usage Purpose</label>
                  <select
                    value={formData.card_usage_purpose}
                    onChange={(e) => updateFormData('card_usage_purpose', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select primary purpose</option>
                    <option value="cashback">Maximum Cashback & Savings</option>
                    <option value="travel">Travel & International Usage</option>
                    <option value="business">Business Expenses & GST</option>
                    <option value="family">Family & Daily Expenses</option>
                    <option value="premium">Premium Lifestyle & Rewards</option>
                    <option value="student">Student & Credit Building</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Existing Credit Cards</label>
                  <select
                    value={formData.existing_cards_count}
                    onChange={(e) => updateFormData('existing_cards_count', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-blue-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select number of cards</option>
                    <option value="0">None - First Credit Card</option>
                    <option value="1">1 Card</option>
                    <option value="2-3">2-3 Cards</option>
                    <option value="4+">4 or More Cards</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Monthly Spending Patterns Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-blue-600" />
                Monthly Spending Patterns
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <ShoppingBag className="w-4 h-4 mr-2 text-green-600" />
                    Grocery & Supermarket Spending
                  </label>
                  <select
                    value={formData.monthly_grocery_spend}
                    onChange={(e) => updateFormData('monthly_grocery_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-blue-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Fuel className="w-4 h-4 mr-2 text-orange-600" />
                    Fuel & Transportation Spending
                  </label>
                  <select
                    value={formData.monthly_fuel_spend}
                    onChange={(e) => updateFormData('monthly_fuel_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹3,000</option>
                    <option value="medium">₹3,000 - ₹8,000</option>
                    <option value="high">₹8,000 - ₹15,000</option>
                    <option value="very-high">Above ₹15,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Coffee className="w-4 h-4 mr-2 text-amber-600" />
                    Dining & Entertainment Spending
                  </label>
                  <select
                    value={formData.monthly_dining_spend}
                    onChange={(e) => updateFormData('monthly_dining_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹3,000</option>
                    <option value="medium">₹3,000 - ₹8,000</option>
                    <option value="high">₹8,000 - ₹15,000</option>
                    <option value="very-high">Above ₹15,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <ShoppingBag className="w-4 h-4 mr-2 text-blue-600" />
                    Online Shopping Spending
                  </label>
                  <select
                    value={formData.monthly_online_shopping}
                    onChange={(e) => updateFormData('monthly_online_shopping', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Home className="w-4 h-4 mr-2 text-purple-600" />
                    Utility Bills & Rent
                  </label>
                  <select
                    value={formData.monthly_utility_bills}
                    onChange={(e) => updateFormData('monthly_utility_bills', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Film className="w-4 h-4 mr-2 text-red-600" />
                    OTT & Entertainment Subscriptions
                  </label>
                  <select
                    value={formData.monthly_ott_spend}
                    onChange={(e) => updateFormData('monthly_ott_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹500</option>
                    <option value="medium">₹500 - ₹1,200</option>
                    <option value="high">₹1,200 - ₹2,500</option>
                    <option value="very-high">Above ₹2,500</option>
                  </select>
                  {formData.monthly_ott_spend && (
                    <p className="mt-2 text-xs text-gray-500">{getOttSpendingEstimate()}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Lifestyle & Preferences Section */}
            <div className="bg-gradient-to-r from-teal-50 to-indigo-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Globe className="w-6 h-6 mr-3 text-indigo-600" />
                Lifestyle & Preferences
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Plane className="w-4 h-4 mr-2 text-teal-600" />
                    International Travel Frequency
                  </label>
                  <select
                    value={formData.international_traveller}
                    onChange={(e) => updateFormData('international_traveller', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select frequency</option>
                    <option value="yes-frequent">Frequent (4+ trips/year)</option>
                    <option value="yes-occasional">Occasional (1-3 trips/year)</option>
                    <option value="yes-rare">Rare (Once every few years)</option>
                    <option value="no">Never/Not interested</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-green-600" />
                    Interested in Travel Insurance
                  </label>
                  <select
                    value={formData.interested_in_insurance}
                    onChange={(e) => updateFormData('interested_in_insurance', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important for me</option>
                    <option value="no">Not necessary</option>
                    <option value="maybe">Nice to have</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-600" />
                    Prefer Airport Lounge Access
                  </label>
                  <select
                    value={formData.likes_lounge_access}
                    onChange={(e) => updateFormData('likes_lounge_access', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important</option>
                    <option value="no">Not necessary</option>
                    <option value="maybe">Nice to have</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Fuel className="w-4 h-4 mr-2 text-orange-600" />
                    Want Fuel Surcharge Waiver
                  </label>
                  <select
                    value={formData.wants_fuel_benefits}
                    onChange={(e) => updateFormData('wants_fuel_benefits', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important</option>
                    <option value="no">Not necessary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Calculator className="w-4 h-4 mr-2 text-blue-600" />
                    Need EMI Conversion Facility
                  </label>
                  <select
                    value={formData.wants_emi_feature}
                    onChange={(e) => updateFormData('wants_emi_feature', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, frequently use</option>
                    <option value="sometimes">Occasionally useful</option>
                    <option value="no">Never use</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Wallet className="w-4 h-4 mr-2 text-gray-600" />
                    Use Digital Wallets Frequently
                  </label>
                  <select
                    value={formData.wallet_user}
                    onChange={(e) => updateFormData('wallet_user', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select usage</option>
                    <option value="yes">Yes, very frequently</option>
                    <option value="sometimes">Sometimes</option>
                    <option value="no">Rarely or never</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-blue-600" />
                Additional Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">City Tier</label>
                  <select
                    value={formData.city_tier}
                    onChange={(e) => updateFormData('city_tier', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select city tier</option>
                    <option value="tier-1">Tier 1 (Metro)</option>
                    <option value="tier-2">Tier 2</option>
                    <option value="tier-3">Tier 3 or Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Family Members</label>
                  <select
                    value={formData.family_members}
                    onChange={(e) => updateFormData('family_members', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select number</option>
                    <option value="1">Single</option>
                    <option value="2-3">2-3 members</option>
                    <option value="4-5">4-5 members</option>
                    <option value="5+">5+ members</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Vehicle Ownership</label>
                  <select
                    value={formData.owns_vehicle}
                    onChange={(e) => updateFormData('owns_vehicle', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select option</option>
                    <option value="car">Own a Car</option>
                    <option value="bike">Own a Bike</option>
                    <option value="both">Own Both</option>
                    <option value="none">Don't Own</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Home Ownership</label>
                  <select
                    value={formData.home_ownership}
                    onChange={(e) => updateFormData('home_ownership', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
                  >
                    <option value="">Select option</option>
                    <option value="owned">Own Home</option>
                    <option value="rented">Renting</option>
                    <option value="parents">Living with Parents</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-8">
              <button
                type="button"
                onClick={generateRecommendations}
                disabled={!isFormComplete()}
                className={`px-12 py-4 rounded-xl font-bold text-lg transition-all duration-200 inline-flex items-center ${
                  isFormComplete()
                    ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:from-teal-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Find My Best Cards
                <ArrowRight className="w-5 h-5 ml-3" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreditCardRecommender;