'use client';

import React, { useState } from 'react';
import { CreditCard, Star, Shield, Plane, Coffee, Car, Film, Wallet, Home, Phone, ArrowRight, Search, Calculator, User, DollarSign, ShoppingBag, Fuel, MapPin, Gamepad2, Smartphone, Zap, Baby, PiggyBank, Globe, Award, Tv } from 'lucide-react';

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

  // Enhanced credit card data with more detailed features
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
      annual_fee_waiver: "₹4L spend"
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
      annual_fee_waiver: "Lifetime Free"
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
      annual_fee_waiver: "₹2L spend"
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
      annual_fee_waiver: "₹50K spend"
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
      annual_fee_waiver: "₹3L spend"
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
      annual_fee_waiver: "₹1.5L spend"
    }
  ];

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const generateRecommendations = () => {
    let scoredCards = creditCards.map(card => {
      let score = 0;
      
      // Income matching (25 points)
      const incomeValue = {
        'below-25k': 20000,
        '25k-50k': 37500,
        '50k-100k': 75000,
        '100k-200k': 150000,
        'above-200k': 250000
      }[formData.monthly_income] || 0;
      
      if (incomeValue >= card.min_income) score += 25;
      
      // Age matching (15 points)
      const ageValue = {
        '18-25': 22,
        '26-35': 30,
        '36-45': 40,
        '46-60': 53,
        '60+': 65
      }[formData.age] || 18;
      
      if (ageValue >= card.min_age) score += 15;
      
      // Credit score matching (25 points)
      const creditScoreValue = {
        'excellent': 780,
        'good': 725,
        'fair': 675,
        'poor': 625,
        'unknown': 650
      }[formData.credit_score] || 650;
      
      if (creditScoreValue >= card.credit_score_req) score += 25;
      
      // Card usage purpose matching (20 points)
      if (formData.card_usage_purpose === 'business' && card.type === 'Business') score += 20;
      if (formData.card_usage_purpose === 'travel' && card.type === 'Travel') score += 20;
      if (formData.card_usage_purpose === 'cashback' && card.type === 'Cashback') score += 20;
      if (formData.card_usage_purpose === 'family' && card.type === 'Family') score += 20;
      if (formData.card_usage_purpose === 'premium' && card.type === 'Premium') score += 20;
      if (formData.card_usage_purpose === 'student' && card.type === 'Entry Level') score += 20;
      
      // Spending pattern matching (15 points total)
      if (formData.monthly_grocery_spend === 'high' && card.features.some(f => f.includes('Grocery'))) score += 5;
      if (formData.monthly_fuel_spend === 'high' && card.features.some(f => f.includes('Fuel'))) score += 5;
      if (formData.monthly_dining_spend === 'high' && card.best_for.includes('Dining')) score += 5;
      
      // Lifestyle preferences (10 points)
      if (formData.international_traveller === 'yes' && card.type === 'Travel') score += 10;
      if (formData.wants_fuel_benefits === 'yes' && card.features.some(f => f.includes('Fuel'))) score += 5;
      if (formData.likes_lounge_access === 'yes' && card.features.some(f => f.includes('Lounge'))) score += 5;
      
      return { ...card, score: Math.min(score, 100) }; // Cap at 100%
    });
    
    // Sort by score and take top 4
    const topCards = scoredCards
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .filter(card => card.score > 35); // Only show cards with decent match
    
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
  };

  const isFormComplete = () => {
    const essentialFields = ['age', 'monthly_income', 'employment_status', 'credit_score', 'card_usage_purpose'];
    return essentialFields.every(field => formData[field]);
  };

  // Helper function to get OTT spending estimate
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

  // Header component
  const Header = () => {
    return (
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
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
            <button 
              onClick={resetForm}
              className="mt-4 text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center"
            >
              <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
              Start Over
            </button>
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No Perfect Matches Found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Based on your current profile, we couldn't find cards that meet all your criteria. Consider building your credit score or starting with a basic card.
              </p>
              <button 
                onClick={resetForm}
                className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-teal-700 hover:to-blue-700 transition-all duration-200 font-semibold"
              >
                Try Different Criteria
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {recommendations.map((card, index) => (
                <div key={index} className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-start space-x-4">
                      {index === 0 && (
                        <div className="bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                          <Star className="w-4 h-4 mr-1 fill-current" />
                          Best Match
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-green-600">{card.reward_rate}</div>
                      <div className="text-sm text-gray-500">Reward Rate</div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-4xl font-bold text-gray-900 mb-3">{card.name}</h3>
                    <div className="flex items-center space-x-4">
                      <span className="text-xl text-gray-600 font-medium">{card.bank}</span>
                      <span className="bg-blue-100 text-blue-800 text-base px-4 py-2 rounded-full font-medium">
                        {card.type}
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-8 mb-10">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 text-xl">Key Features</h4>
                      <ul className="space-y-3">
                        {card.features.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="text-gray-600 flex items-center">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mr-4 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 text-xl">Best For</h4>
                      <div className="flex flex-wrap gap-2">
                        {card.best_for.map((category, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 text-sm px-3 py-2 rounded-full">
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 text-xl">Fees & Benefits</h4>
                      <div className="text-gray-600 space-y-3">
                        <div className="flex justify-between">
                          <span>Annual Fee:</span>
                          <span className="font-semibold">₹{card.annual_fee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Joining Bonus:</span>
                          <span className="font-semibold text-green-600">₹{card.joining_bonus.toLocaleString()}</span>
                        </div>
                        <div className="text-sm text-blue-600">
                          Fee Waiver: {card.annual_fee_waiver}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 text-xl">Eligibility</h4>
                      <div className="text-gray-600 space-y-3">
                        <div className="flex justify-between">
                          <span>Min Income:</span>
                          <span className="font-semibold">₹{card.min_income.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Min Age:</span>
                          <span className="font-semibold">{card.min_age} years</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Credit Score:</span>
                          <span className="font-semibold">{card.credit_score_req}+</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-gray-200 flex justify-between items-center">
                    <div className="flex items-center text-base text-gray-500">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                        Match Score: {card.score}%
                      </div>
                    </div>
                    <button className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-10 py-4 rounded-xl hover:from-teal-700 hover:to-blue-700 transition-all duration-200 font-semibold inline-flex items-center text-lg">
                      Apply Now
                      <ArrowRight className="w-5 h-5 ml-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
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
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6">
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
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-1000 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all block font-bold text-gray-800 mb-3"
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