import React, { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, getDocs, doc, addDoc, serverTimestamp, query, where, updateDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Projects() {
  const { profile, user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // For Admin: Adding a new project
  const [isAdding, setIsAdding] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', clientId: '', userId: '', status: 'Planning', type: 'Website' });
  const [clientsList, setClientsList] = useState<any[]>([]);

  const fetchProjects = async () => {
    try {
      let q;
      if (profile?.role === 'admin') {
        q = collection(db, 'projects');
      } else {
        q = query(collection(db, 'projects'), where('userId', '==', user?.uid));
      }
      const snapshot = await getDocs(q);
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as any) })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'projects');
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    if (profile?.role === 'admin') {
      try {
        const snapshot = await getDocs(collection(db, 'clients'));
        setClientsList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (e) {
        handleFirestoreError(e, OperationType.LIST, 'clients');
      }
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, [user, profile]);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const selectedClient = clientsList.find(c => c.id === newProject.clientId);
      if(!selectedClient) return;
      
      await addDoc(collection(db, 'projects'), {
        name: newProject.name,
        clientId: newProject.clientId,
        userId: selectedClient.userId,
        status: newProject.status,
        type: newProject.type,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsAdding(false);
      setNewProject({ name: '', clientId: '', userId: '', status: 'Planning', type: 'Website' });
      fetchProjects();
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'projects');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Projects Overview</h1>
        {profile?.role === 'admin' && (
          <button onClick={() => setIsAdding(!isAdding)} className="bg-[#1e40af] text-white px-4 py-2 rounded font-semibold text-sm hover:bg-[#1e3a8a]">
            {isAdding ? 'Cancel' : '+ New Project'}
          </button>
        )}
      </div>

      {isAdding && profile?.role === 'admin' && (
        <form onSubmit={handleCreateProject} className="bg-white p-6 rounded-lg border border-slate-200 mb-8 max-w-2xl shadow-sm">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Project Name</label>
              <input required type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 bg-slate-50" value={newProject.name} onChange={e => setNewProject({...newProject, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Client</label>
              <select required className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 bg-slate-50" value={newProject.clientId} onChange={e => setNewProject({...newProject, clientId: e.target.value})}>
                <option value="">Select a Client</option>
                {clientsList.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type</label>
              <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-800 bg-slate-50" value={newProject.type} onChange={e => setNewProject({...newProject, type: e.target.value})}>
                <option>Website</option>
                <option>System/App</option>
              </select>
            </div>
          </div>
          <button type="submit" className="bg-[#1e40af] text-white px-6 py-2 rounded font-semibold text-sm">Save Project</button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6">
        {projects.length === 0 && <div className="text-slate-500">No projects found.</div>}
        {projects.map(p => (
           <div key={p.id} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between">
             <div className="mb-4 md:mb-0">
               <h3 className="font-bold text-lg text-[#1e3a8a]">{p.name}</h3>
               <div className="flex space-x-4 text-sm text-slate-500 mt-2">
                  <span>Type: <span className="font-medium text-slate-700">{p.type}</span></span>
                  {profile?.role === 'admin' && <span>Client ID: <span className="font-medium text-slate-700">{p.clientId.substring(0, 8)}...</span></span>}
               </div>
             </div>
             
             <div className="flex items-center space-x-4">
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">{p.status}</span>
                <Link to={`/dashboard/projects/${p.id}`} className="text-[#1e40af] text-sm font-semibold hover:underline">View Tasks & Details →</Link>
             </div>
           </div>
        ))}
      </div>
    </div>
  );
}
