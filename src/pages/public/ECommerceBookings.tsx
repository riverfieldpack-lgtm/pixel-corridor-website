import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function ECommerceBookings() {
  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8 text-black min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto flex flex-col items-start justify-center h-[50vh]">
        <h1 className="text-5xl font-light mb-16 tracking-tight text-slate-800">
          WooCommerce Bookings <br />and Appointments
        </h1>
        <div className="flex flex-col md:flex-row gap-12 max-w-5xl text-left mb-12">
          <p className="text-xl text-slate-700 flex-1 leading-relaxed">
            WooCommerce Bookings and Appointments is a powerful plugin that allows you to convert your Time, Products or Services into Bookable Resources.
          </p>
          <p className="text-xl text-slate-700 flex-1 leading-relaxed">
            This plugin allows service providers and businesses of all types to easily integrate and empower their WooCommerce website with a booking solution.
          </p>
        </div>
        <button className="flex items-center text-xl text-slate-800 font-medium hover:text-blue-600 transition-colors">
          Read More
          <span className="ml-3 border border-slate-300 rounded-full p-1 border-gray-400">
            <ChevronRight size={20} className="text-slate-500" />
          </span>
        </button>
      </div>
    </div>
  );
}
