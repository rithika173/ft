import React, { useEffect, useState } from 'react';

const USER_KEY = 'ft_user_data';

function Profile() {
  const [form, setForm] = useState({ name: '', height: 170, weight: 70 });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        setForm({ name: data.name || '', height: data.height || 170, weight: data.weight || 70 });
      }
    } catch {}
  }, []);

  const save = (e) => {
    e.preventDefault();
    localStorage.setItem(USER_KEY, JSON.stringify(form));
  };

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-xl mx-auto">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Profile Settings</h2>
          <form onSubmit={save} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Name</label>
              <input value={form.name} onChange={(e)=>setForm(f=>({ ...f, name: e.target.value }))} className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Height (cm)</label>
                <input type="number" value={form.height} onChange={(e)=>setForm(f=>({ ...f, height: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Weight (kg)</label>
                <input type="number" value={form.weight} onChange={(e)=>setForm(f=>({ ...f, weight: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
              </div>
            </div>
            <button className="btn-primary w-full">Save</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;


