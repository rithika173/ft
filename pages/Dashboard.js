import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { computeGamificationSummary } from '../services/gamification';

const STORAGE_KEY = 'ft_user_data';

function Dashboard() {
  const { user } = useAuth();
  const [userData, setUserData] = useState({
    name: user?.name || 'User',
    height: user?.height || null,
    weight: user?.weight || null,
    steps: 8420,
    targetSteps: 10000,
    calories: 1850,
    targetCalories: 2000,
    activeMinutes: 45,
    targetActiveMinutes: 60,
    waterIntake: 6,
    targetWater: 8,
    weightChange: -1.2,
    streak: 7,
    weeklyData: [65, 68, 67, 69, 71, 70, 72.5]
  });

  const updateUserData = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (user) {
      console.log('User data from auth context:', user);
      setUserData(prev => ({
        ...prev,
        name: user.name,
        height: user.height,
        weight: user.weight
      }));
    }
  }, [user]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setUserData(prev => ({ ...prev, ...parsed }));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  }, [userData]);

  const bmi = (() => {
    const h = Number(userData.height);
    const w = Number(userData.weight);
    console.log('BMI calculation - Height:', h, 'Weight:', w);
    if (!h || !w) return null;
    const m = h / 100;
    const bmiValue = +(w / (m * m)).toFixed(1);
    console.log('Calculated BMI:', bmiValue);
    return bmiValue;
  })();

  const bmiStatus = (() => {
    if (bmi == null) return '';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  })();

  const gamify = computeGamificationSummary();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header userData={userData} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">BMI</div>
            <div className="text-2xl font-bold">{bmi ?? '-'}</div>
            {bmi != null && <div className="text-sm mt-1 text-black dark:text-white/80">Status: {bmiStatus}</div>}
          </div>
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">Streak</div>
            <div className="text-2xl font-bold">{gamify.streak} days</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">Level</div>
            <div className="text-2xl font-bold">{gamify.level}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link to="/workouts" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Workouts</div>
            <div className="text-sm text-black dark:text-white/80">Log and review sessions</div>
          </Link>
          <Link to="/nutrition" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Nutrition</div>
            <div className="text-sm text-black dark:text-white/80">Track your meals</div>
          </Link>
          <Link to="/mood" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Mood</div>
            <div className="text-sm text-black dark:text-white/80">Daily journal</div>
          </Link>
          <Link to="/gamification" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Gamification</div>
            <div className="text-sm text-black dark:text-white/80">Badges and levels</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


