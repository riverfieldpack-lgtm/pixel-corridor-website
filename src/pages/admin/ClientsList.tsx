import React, { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function ClientsList() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'clients'));
        setClients(snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as any) })));
      } catch (e) {
        handleFirestoreError(e, OperationType.LIST, 'clients');
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  if (loading) return <div>Loading clients...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Clients Directory</h1>
      
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-slate-200">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Company Name</th>
              <th className="px-6 py-4">Industry</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Budget</th>
              <th className="px-6 py-4">Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {clients.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No clients currently registered.</td>
              </tr>
            )}
            {clients.map(client => (
              <tr key={client.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-bold text-[#1e3a8a]">{client.companyName}</td>
                <td className="px-6 py-4">{client.industry}</td>
                <td className="px-6 py-4">{client.companySize}</td>
                <td className="px-6 py-4">{client.budget}</td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded font-semibold text-xs border border-blue-100">
                    {client.pipelineStage}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
