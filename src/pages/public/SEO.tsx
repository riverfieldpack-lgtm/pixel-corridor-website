import React from 'react';
import { Check } from 'lucide-react';

const seoPlans = [
  {
    name: "SEO DIY Tool",
    priceBWP: '1,899',
    unit: '/ per month',
    highlight: '* Ideal for those who want to take control with the help of a smart SEO tool in Botswana',
    features: [
      'Dashboard to monitor your own SEO Data',
      'Website Audit Tool',
      'Suggested actions items to fix your SEO',
      'SEO Academy \u2013 keep abreast of SEO training'
    ],
    footer: 'This is perfect for anyone looking to get started with DIY SEO tool in Botswana and build up their organic traffic with the best SEO practices.',
    colorText: 'text-blue-500',
    colorCheck: 'text-blue-500',
    headerStyle: 'bg-[#f0f4fa]'
  },
  {
    name: "Done For You",
    priceBWP: '2,899 *',
    unit: '/ per month',
    highlight: '* We do not create new content, we can help provide you with a content guide with the keywords that your customers are searching for so that you can write the copy;',
    features: [
      'Keyword research',
      'Title tag keyword update',
      'Meta Tag keyword update',
      'Sitemap Indexing',
      'Competitor Keyword Benchmarking',
      'Local SEO with Google My Business',
      'Track Your Backlinks',
      'Reporting'
    ],
    footer: '',
    colorText: 'text-red-500',
    colorCheck: 'text-red-500',
    headerStyle: 'bg-[#faf0f0]'
  }
];

export default function SEO() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">SEO Packages</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
            Choosing the right SEO package is key to the overall success. Our SEO services are designed to deliver just that.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-0 max-w-5xl mx-auto border border-gray-200 rounded-lg overflow-hidden bg-white">
          {seoPlans.map((plan, idx) => (
            <div key={idx} className={`flex flex-col h-full border-b md:border-b-0 ${idx === 0 ? 'md:border-r border-gray-200' : ''}`}>
              <div className="p-10 flex-grow">
                <h3 className={`text-3xl font-bold mb-6 ${plan.colorText}`}>{plan.name}</h3>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className={`text-3xl font-bold ${plan.colorText}`}>P {plan.priceBWP}</span>
                  <span className={`text-sm ${plan.colorText}`}>{plan.unit}</span>
                </div>

                <p className="text-orange-500 text-sm font-medium mb-12">
                  {plan.highlight}
                </p>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-slate-700">
                      <Check size={16} className={`mr-3 mt-1 flex-shrink-0 ${plan.colorCheck}`} strokeWidth={3} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.footer && (
                  <p className="text-slate-800 font-medium leading-relaxed mt-auto">
                    {plan.footer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
