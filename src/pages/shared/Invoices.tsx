import React, { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, getDocs, doc, addDoc, serverTimestamp, query, where, updateDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';

export default function Invoices() {
  const { profile, user } = useAuth();
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Admin form
  const [clients, setClients] = useState<any[]>([]);
  const [newInvoice, setNewInvoice] = useState({ clientId: '', amount: 0, status: 'Pending', type: 'One-time' });
  const [isAdding, setIsAdding] = useState(false);

  const fetchData = async () => {
    try {
      let q;
      if (profile?.role === 'admin') {
        q = collection(db, 'invoices');
        const cSnap = await getDocs(collection(db, 'clients'));
        setClients(cSnap.docs.map(c => ({ id: c.id, ...c.data()})));
      } else {
        q = query(collection(db, 'invoices'), where('userId', '==', user?.uid));
      }
      const snapshot = await getDocs(q);
      setInvoices(snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as any) })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'invoices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [profile, user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const selectedClient = clients.find(c => c.id === newInvoice.clientId);
      if(!selectedClient) return;
      await addDoc(collection(db, 'invoices'), {
        amount: Number(newInvoice.amount),
        clientId: newInvoice.clientId,
        userId: selectedClient.userId,
        status: newInvoice.status,
        type: newInvoice.type,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsAdding(false);
      setNewInvoice({ clientId: '', amount: 0, status: 'Pending', type: 'One-time' });
      fetchData();
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'invoices');
    }
  };

  const handlePay = async (invoiceId: string) => {
    try {
      await updateDoc(doc(db, 'invoices', invoiceId), {
        status: 'Paid',
        updatedAt: serverTimestamp()
      });
      fetchData();
    } catch(e) {
      handleFirestoreError(e, OperationType.UPDATE, 'invoices');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Invoices & Billing</h1>
        {profile?.role === 'admin' && (
          <button onClick={() => setIsAdding(!isAdding)} className="bg-[#1e40af] text-white px-4 py-2 rounded font-semibold text-sm hover:bg-[#1e3a8a]">
            {isAdding ? 'Cancel' : '+ New Invoice'}
          </button>
        )}
      </div>

      {isAdding && profile?.role === 'admin' && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-lg border border-slate-200 mb-8 max-w-2xl shadow-sm">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Client</label>
              <select required className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-slate-50 relative" value={newInvoice.clientId} onChange={e => setNewInvoice({...newInvoice, clientId: e.target.value})}>
                <option value="">Select a Client</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Amount ($)</label>
              <input required type="number" step="0.01" className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-slate-50" value={newInvoice.amount} onChange={e => setNewInvoice({...newInvoice, amount: parseFloat(e.target.value)})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type</label>
              <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-slate-50 relative" value={newInvoice.type} onChange={e => setNewInvoice({...newInvoice, type: e.target.value})}>
                <option>One-time</option>
                <option>Subscription</option>
              </select>
            </div>
          </div>
          <button type="submit" className="bg-[#1e40af] text-white px-6 py-2 rounded font-semibold text-sm">Save Invoice</button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
         {invoices.length === 0 && <p className="text-slate-500 text-sm">No invoices found.</p>}
         {invoices.map(inv => (
           <div key={inv.id} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between">
              <div className="mb-4 sm:mb-0">
                <div className="text-lg font-bold text-slate-800">${parseFloat(inv.amount).toFixed(2)}</div>
                <div className="text-sm text-slate-500">Type: <span className="font-semibold">{inv.type}</span></div>
                {profile?.role === 'admin' && <div className="text-xs text-slate-400 mt-1">Client ID: {inv.clientId}</div>}
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${inv.status === 'Paid' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                  {inv.status}
                </span>
                {inv.status !== 'Paid' && profile?.role === 'client' && (
                  <button onClick={() => handlePay(inv.id)} className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-1.5 rounded text-sm font-semibold transition-colors">
                    Pay Now
                  </button>
                )}
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
