import React from 'react';
import { Check } from 'lucide-react';

const maintenancePlans = [
  {
    name: 'Bronze',
    hours: '2 HOURS PER MONTH',
    priceBWP: '1,630',
    features: [
      'Content Management',
      'Bug fixes',
      '2 hours per month'
    ],
    color: 'text-orange-500',
    bgColor: 'bg-orange-600',
    borderColor: 'border-orange-500'
  },
  {
    name: 'Silver',
    hours: '4 HOURS PER MONTH',
    priceBWP: '2,900',
    features: [
      'Content Management',
      'Bug fixes',
      '4 hours per month'
    ],
    color: 'text-green-400',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-400'
  },
  {
    name: 'Gold',
    hours: '6 HOURS PER MONTH',
    priceBWP: '4,368',
    features: [
      'Content Management',
      'Bug fixes',
      '6 hours per month'
    ],
    color: 'text-blue-400',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-400'
  }
];

export default function Maintenance() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Website Maintenance</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
            Keep your digital presence secure, fast, and up-to-date with our maintenance plans.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {maintenancePlans.map((plan, idx) => (
            <div key={idx} className="bg-white text-slate-800 rounded-lg overflow-hidden flex flex-col items-center">
              <div className="bg-slate-400 w-full py-2 text-center text-white font-bold text-sm tracking-wider">
                {plan.hours}
              </div>
              <div className="pt-10 pb-6 text-center">
                <h3 className={`text-4xl font-bold mb-4 ${plan.color}`}>{plan.name}</h3>
                <div className="flex items-end justify-center gap-1 mb-8">
                  <span className={`text-2xl font-bold ${plan.color}`}>P</span>
                  <span className={`text-4xl font-bold ${plan.color}`}>{plan.priceBWP}</span>
                </div>
                
                <ul className="space-y-4 mb-10 px-8 text-left">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-slate-600 font-medium">
                      <Check size={18} className={`mr-3 ${plan.color}`} strokeWidth={3} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto pb-8 w-full px-8">
                <button className={`w-full py-3 rounded-full border-2 ${plan.borderColor} ${plan.color} font-bold text-sm tracking-wider hover:${plan.bgColor} hover:text-white transition-colors`}>
                  GET A QUOTE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
