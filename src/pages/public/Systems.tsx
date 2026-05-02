import React from 'react';
import { Check, Settings, Code, Server, CreditCard, RefreshCw } from 'lucide-react';

const systemTiers = [
  {
    name: 'Essential System',
    description: 'Perfect for small businesses needing to automate specific workflows or a basic internal CRM.',
    features: [
      'Core module development (1-2 main features)',
      'Basic user roles and permissions',
      'Standard reporting dashboard',
      'Cloud hosting setup'
    ],
    estimatedCost: 'From P 15,000',
    icon: <Settings className="w-8 h-8 text-blue-400 mb-4" />
  },
  {
    name: 'Advanced Enterprise',
    description: 'Comprehensive ERP or advanced CRM with multiple integrations and complex data flows.',
    features: [
      'Multi-module architecture',
      'Advanced role-based access control (RBAC)',
      'Third-party API integrations (e.g., Accounting, Payment)',
      'Custom analytics and export capabilities'
    ],
    estimatedCost: 'From P 45,000',
    icon: <Server className="w-8 h-8 text-blue-400 mb-4" />
  },
  {
    name: 'Bespoke / Large Scale',
    description: 'Complete digital transformation. High scalability, mobile apps, and dedicated support.',
    features: [
      'Full-stack custom development',
      'Microservices architecture',
      'Mobile application (iOS/Android)',
      'Ongoing dedicated developer support'
    ],
    estimatedCost: 'Custom Quotation',
    icon: <Code className="w-8 h-8 text-blue-400 mb-4" />
  }
];

const paymentModels = [
  {
    title: 'Fixed Price Milestones',
    icon: <CreditCard className="w-12 h-12 text-blue-500 mb-4" />,
    description: 'Best for projects with a clearly defined scope and requirements from the start.',
    points: [
      'Clear upfront cost estimation',
      'Payment tied to specific project deliverables',
      'Scope is locked in during the planning phase',
      'Predictable budgeting for your company'
    ]
  },
  {
    title: 'Retainer / Subscription',
    icon: <RefreshCw className="w-12 h-12 text-green-500 mb-4" />,
    description: 'Best for evolving systems that need continuous development, updates, and scaling.',
    points: [
      'Flexible scope that adapts to your needs',
      'Manageable monthly payments rather than lump sums',
      'Continuous dedicated developer time',
      'Includes ongoing maintenance and feature additions'
    ]
  }
];

export default function Systems() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Custom Systems & Applications</h1>
          <p className="text-xl text-blue-200/80 max-w-3xl mx-auto">
            We build bespoke ERPs, CRMs, and internal business applications tailored to your specific operational needs. Choose the scale that fits your business.
          </p>
        </div>

        {/* System Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {systemTiers.map((tier, idx) => (
            <div key={idx} className="bg-[#0f1c3f] border border-[#1e2f5d] rounded-2xl p-8 flex flex-col hover:border-blue-500 transition-colors">
              {tier.icon}
              <h3 className="text-2xl font-bold mb-3">{tier.name}</h3>
              <p className="text-sm text-gray-400 mb-6 flex-grow">{tier.description}</p>
              
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-200">
                    <Check size={16} className="text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-[#1e2f5d]">
                <div className="text-2xl font-bold text-white">{tier.estimatedCost}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Models */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Flexible Payment Models</h2>
          <p className="text-lg text-blue-200/80 max-w-2xl mx-auto">
            We understand that every business has different cash flow and operational requirements. We offer two engagement models to suit your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {paymentModels.map((model, idx) => (
            <div key={idx} className="bg-gradient-to-br from-[#0f1c3f] to-[#0a1229] border border-[#1e2f5d] rounded-2xl p-10 relative overflow-hidden">
              <div className="relative z-10">
                {model.icon}
                <h3 className="text-3xl font-bold mb-4">{model.title}</h3>
                <p className="text-blue-200/70 mb-8">{model.description}</p>
                
                <ul className="space-y-4">
                  {model.points.map((point, i) => (
                    <li key={i} className="flex items-start text-gray-200">
                      <Check size={20} className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
