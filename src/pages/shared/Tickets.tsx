import React, { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, getDocs, addDoc, serverTimestamp, query, where, updateDoc, doc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';

export default function Tickets() {
  const { profile, user } = useAuth();
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Client form
  const [newSubject, setNewSubject] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [clientProfile, setClientProfile] = useState<any>(null);

  const fetchTickets = async () => {
    try {
      let q;
      if (profile?.role === 'admin') {
        q = collection(db, 'tickets');
      } else {
        q = query(collection(db, 'tickets'), where('userId', '==', user?.uid));
        
        // Also get their client profile so we can link clientId
        const cSnap = await getDocs(query(collection(db, 'clients'), where('userId', '==', user?.uid)));
        if (!cSnap.empty) setClientProfile(cSnap.docs[0].data());
      }
      
      const snapshot = await getDocs(q);
      setTickets(snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as any) })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [profile, user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, 'tickets'), {
        userId: user.uid,
        clientId: clientProfile?.userId || 'unknown', // Typically we have a unique doc id for client, but here userId works as clientId placeholder locally
        subject: newSubject,
        status: 'Open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsAdding(false);
      setNewSubject('');
      fetchTickets();
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'tickets');
    }
  };

  const updateStatus = async (ticketId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'tickets', ticketId), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
      fetchTickets();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, 'tickets');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Support Tickets</h1>
        {profile?.role === 'client' && (
          <button onClick={() => setIsAdding(!isAdding)} className="bg-[#1e40af] text-white px-4 py-2 rounded font-semibold text-sm hover:bg-[#1e3a8a]">
            {isAdding ? 'Cancel' : '+ Open Ticket'}
          </button>
        )}
      </div>

      {isAdding && profile?.role === 'client' && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-lg border border-slate-200 mb-8 max-w-2xl shadow-sm">
          <div className="mb-4">
            <label className="block text-sm font-semibold text-slate-700 mb-1">Subject</label>
            <input required type="text" placeholder="Describe your issue..." className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-slate-50" value={newSubject} onChange={e => setNewSubject(e.target.value)} />
          </div>
          <button type="submit" className="bg-[#1e40af] text-white px-6 py-2 rounded font-semibold text-sm">Submit Ticket</button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
         {tickets.length === 0 && <p className="text-slate-500 text-sm">No support tickets found.</p>}
         {tickets.map(t => (
           <div key={t.id} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between">
              <div className="mb-4 sm:mb-0">
                <div className="text-base font-bold text-slate-800">{t.subject}</div>
                {profile?.role === 'admin' && <div className="text-xs text-slate-400 mt-1">User ID: {t.userId}</div>}
              </div>
              <div className="flex items-center space-x-4">
                {profile?.role === 'admin' ? (
                   <select 
                     value={t.status}
                     onChange={e => updateStatus(t.id, e.target.value)}
                     className={`px-3 py-1 rounded-full text-xs font-bold border outline-none ${t.status === 'Resolved' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}
                   >
                     <option>Open</option>
                     <option>In Progress</option>
                     <option>Resolved</option>
                   </select>
                ) : (
                   <span className={`px-3 py-1 rounded-full text-xs font-bold border ${t.status === 'Resolved' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                      {t.status}
                   </span>
                )}
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
