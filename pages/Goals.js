import React, { useEffect, useState } from 'react';
import { getGoals, createGoal, updateGoal, deleteGoal } from '../services/goals';
import { computeGamificationSummary } from '../services/gamification';

function Goals() {
  const [goals, setGoals] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ id: null, title: '', target: 0, dueDate: '' });

  useEffect(() => {
    loadGoals();
    setBadges(computeGamificationSummary().badges);
  }, []);

  const loadGoals = async () => {
    try {
      setLoading(true);
      const goalsData = await getGoals();
      setGoals(goalsData);
    } catch (error) {
      console.error('Failed to load goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await updateGoal(form.id, form);
      } else {
        await createGoal(form);
      }
      await loadGoals();
      setForm({ id: null, title: '', target: 0, dueDate: '' });
    } catch (error) {
      console.error('Failed to save goal:', error);
    }
  };

  const editGoal = (goal) => setForm({ id: goal.id, title: goal.title, target: goal.target, dueDate: goal.dueDate || '' });
  const deleteGoalItem = async (id) => {
    try {
      await deleteGoal(id);
      await loadGoals();
    } catch (error) {
      console.error('Failed to delete goal:', error);
    }
  };

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Goals</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm text-black dark:text-white/80 mb-1">Goal Title</label>
              <input type="text" value={form.title} onChange={(e)=>setForm(f=>({ ...f, title: e.target.value }))} placeholder="e.g., Run 5K" className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-sm text-black dark:text-white/80 mb-1">Target</label>
              <input type="number" value={form.target} onChange={(e)=>setForm(f=>({ ...f, target: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-sm text-black dark:text-white/80 mb-1">Due Date</label>
              <input type="date" value={form.dueDate} onChange={(e)=>setForm(f=>({ ...f, dueDate: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-4">
              <button type="submit" className="btn-primary w-full">{form.id ? 'Update Goal' : 'Add Goal'}</button>
            </div>
          </form>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-3">My Goals</h3>
          <div className="space-y-3">
            {loading && <div className="text-black dark:text-white/70">Loading goals...</div>}
            {!loading && goals.length === 0 && <div className="text-black dark:text-white/70">No goals yet. Add one above!</div>}
            {!loading && goals.map(goal => (
              <div key={goal.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 gap-2">
                <div className="text-black dark:text-white/90">
                  <div className="font-semibold">{goal.title}</div>
                  <div className="text-black/70 dark:text-white/70 text-sm">Target: {goal.target} · Progress: {goal.progress || 0} · Due: {goal.dueDate || 'No deadline'}</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary" onClick={()=>editGoal(goal)}>Edit</button>
                  <button className="btn-secondary" onClick={()=>deleteGoalItem(goal.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-2">Achievements</h3>
          <div className="flex flex-wrap gap-2">
            {badges.length === 0 && <div className="text-gray-700 dark:text-white/80">No badges yet. Keep going!</div>}
            {badges.map(b => (
              <div key={b.id} className="px-3 py-2 rounded-xl bg-white/70 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-900 dark:text-white/90 text-sm">
                {b.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Goals;


