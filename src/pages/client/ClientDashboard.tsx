import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function ClientDashboard() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    if(!user) return;
    const fetchProfile = async () => {
      try {
        const q = query(collection(db, 'clients'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        if(!snapshot.empty) {
          setProfileData(snapshot.docs[0].data());
        }
      } catch (e) {
        handleFirestoreError(e, OperationType.GET, 'clients');
      }
    };
    fetchProfile();
  }, [user]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Client Portal</h1>
      
      {profileData ? (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-8 max-w-3xl">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Project Overview</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-500 block mb-1">Company</span>
              <span className="font-semibold text-slate-800">{profileData.companyName}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Current Stage</span>
              <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{profileData.pipelineStage}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg mb-8 max-w-3xl">
          <h2 className="text-orange-800 font-bold mb-2">Welcome to your Portal!</h2>
          <p className="text-orange-700 text-sm mb-4">You need to complete your onboarding profile to help us start your project.</p>
          <a href="/onboarding" className="inline-block bg-orange-500 text-white px-4 py-2 rounded font-semibold text-sm">Complete Onboarding</a>
        </div>
      )}
    </div>
  );
}
