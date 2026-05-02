import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, addDoc, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    companySize: '1-10',
    industry: '',
    budget: '$1k - $5k',
    projectType: 'Website',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    
    try {
      // Create a specific ID or let addDoc. Let's use user.uid since user is 1:1 with ClientProfile usually, but instruction says clients/{clientId} with userId property.
      // We will use addDoc.
      await addDoc(collection(db, 'clients'), {
        userId: user.uid,
        companyName: formData.companyName,
        companySize: formData.companySize,
        industry: formData.industry,
        budget: formData.budget,
        projectType: formData.projectType,
        pipelineStage: 'Lead',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      navigate('/dashboard');
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'clients');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-slate-100">
        <h2 className="text-2xl font-bold text-[#1e3a8a] mb-6">Client Project Intake</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Company Name</label>
            <input required type="text" className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Company Size</label>
            <select className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800" value={formData.companySize} onChange={e => setFormData({...formData, companySize: e.target.value})}>
              <option>1</option>
              <option>2-10</option>
              <option>11-50</option>
              <option>50+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Industry</label>
            <input required type="text" className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800" value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Budget</label>
            <select className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}>
              <option>Under $1k</option>
              <option>$1k - $5k</option>
              <option>$5k - $20k</option>
              <option>$20k+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Project Type</label>
            <select className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800" value={formData.projectType} onChange={e => setFormData({...formData, projectType: e.target.value})}>
              <option>Website</option>
              <option>E-Commerce</option>
              <option>Systems (ERP/CRM)</option>
              <option>SaaS Setup</option>
            </select>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] text-white font-bold py-3 rounded transition-colors disabled:opacity-50">
            {loading ? 'Saving...' : 'Complete Onboarding'}
          </button>
        </form>
      </div>
    </div>
  );
}
