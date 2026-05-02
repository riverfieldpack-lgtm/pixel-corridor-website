import React, { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, getDocs, updateDoc, doc, serverTimestamp } from 'firebase/firestore';

export default function Pipeline() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const stages = ['Lead', 'Proposal', 'Contract', 'Development', 'Delivery', 'Support'];

  const fetchClients = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'clients'));
      const data = snapshot.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
      setClients(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'clients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleStageChange = async (clientId: string, newStage: string) => {
    try {
      const clientDoc = doc(db, 'clients', clientId);
      await updateDoc(clientDoc, {
        pipelineStage: newStage,
        updatedAt: serverTimestamp()
      });
      fetchClients();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, 'clients');
    }
  };

  if (loading) return <div>Loading pipeline...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Sales Pipeline</h1>
      
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {stages.map(stage => (
          <div key={stage} className="flex-none w-72 bg-slate-100 rounded-lg p-4">
            <h3 className="font-bold text-slate-700 mb-4">{stage}</h3>
            
            <div className="space-y-4">
              {clients.filter(c => c.pipelineStage === stage).map(client => (
                <div key={client.id} className="bg-white p-4 rounded shadow-sm border border-slate-200">
                  <div className="font-bold text-[#1e3a8a]">{client.companyName}</div>
                  <div className="text-xs text-slate-500 mb-3">{client.projectType} • {client.budget}</div>
                  
                  <select 
                    value={client.pipelineStage} 
                    onChange={e => handleStageChange(client.id, e.target.value)}
                    className="w-full text-xs p-1.5 border border-slate-300 rounded bg-slate-50"
                  >
                    {stages.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              ))}
              {clients.filter(c => c.pipelineStage === stage).length === 0 && (
                <div className="text-center text-sm text-slate-400 py-4">No clients</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
