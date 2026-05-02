import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, serverTimestamp, query, where, deleteDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';

export default function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();
  const { profile } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Admin New Task
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const fetchProjectAndTasks = async () => {
    if (!projectId) return;
    try {
      const docRef = doc(db, 'projects', projectId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProject({ id: docSnap.id, ...docSnap.data() });
      }

      const tasksRef = collection(db, 'projects', projectId, 'tasks');
      const taskSnap = await getDocs(tasksRef);
      setTasks(taskSnap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'projects/tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectAndTasks();
  }, [projectId]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !project?.userId) return;
    try {
      await addDoc(collection(db, 'projects', projectId, 'tasks'), {
        userId: project.userId,
        title: newTaskTitle,
        status: 'To Do',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewTaskTitle('');
      fetchProjectAndTasks();
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'tasks');
    }
  };

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    if (profile?.role !== 'admin') return; // Only admin updates status for now, or allow client if requested
    const newStatus = currentStatus === 'Done' ? 'To Do' : 'Done';
    try {
      const taskRef = doc(db, 'projects', projectId!, 'tasks', taskId);
      await updateDoc(taskRef, {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
      fetchProjectAndTasks();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, 'tasks');
    }
  };
  
  const deleteTask = async (taskId: string) => {
    if (profile?.role !== 'admin') return;
    try {
      const taskRef = doc(db, 'projects', projectId!, 'tasks', taskId);
      await deleteDoc(taskRef);
      fetchProjectAndTasks();
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, 'tasks');
    }
  }

  if (loading) return <div>Loading project details...</div>;
  if (!project) return <div>Project not found.</div>;

  const completedCount = tasks.filter(t => t.status === 'Done').length;
  const progress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div>
      <div className="mb-6">
        <Link to="/dashboard/projects" className="text-blue-600 hover:underline text-sm font-semibold mb-2 inline-block">← Back to Projects</Link>
        <h1 className="text-2xl font-bold text-slate-800">{project.name}</h1>
        <p className="text-slate-500 text-sm mt-1">Status: <span className="font-semibold text-slate-700">{project.status}</span></p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-8">
         <h2 className="text-lg font-bold text-slate-800 mb-4">Progress</h2>
         <div className="w-full bg-slate-100 rounded-full h-4 mb-2">
            <div className="bg-green-500 h-4 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
         </div>
         <p className="text-sm font-semibold text-slate-500">{progress}% Completed ({completedCount} / {tasks.length} tasks)</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
         <h2 className="text-lg font-bold text-slate-800 mb-4">Task List</h2>
         
         {profile?.role === 'admin' && (
           <form onSubmit={handleAddTask} className="flex mb-6">
             <input 
               type="text" 
               required
               placeholder="New task title..." 
               className="flex-1 border border-slate-300 rounded-l px-4 py-2 text-sm"
               value={newTaskTitle}
               onChange={e => setNewTaskTitle(e.target.value)}
             />
             <button type="submit" className="bg-[#1e40af] text-white px-6 py-2 rounded-r font-semibold text-sm">Add</button>
           </form>
         )}

         <div className="space-y-3">
           {tasks.length === 0 && <p className="text-slate-500 text-sm">No tasks added yet.</p>}
           {tasks.map(task => (
             <div key={task.id} className="flex items-center justify-between p-3 border border-slate-100 rounded hover:bg-slate-50 transition-colors">
                <div className="flex items-center">
                  <button 
                    onClick={() => toggleTaskStatus(task.id, task.status)}
                    disabled={profile?.role !== 'admin'}
                    className={`mr-3 ${task.status === 'Done' ? 'text-green-500' : 'text-slate-300'} ${profile?.role === 'admin' ? 'hover:text-green-600' : 'cursor-default'}`}
                  >
                    {task.status === 'Done' ? <CheckCircle size={20} /> : <Circle size={20} />}
                  </button>
                  <span className={`text-sm font-semibold ${task.status === 'Done' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.title}</span>
                </div>
                {profile?.role === 'admin' && (
                  <button onClick={() => deleteTask(task.id)} className="text-red-400 hover:text-red-600 p-1">
                    <Trash2 size={16} />
                  </button>
                )}
             </div>
           ))}
         </div>
      </div>
    </div>
  );
}
