import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Calendar, Activity, RefreshCw, FileText, Plus, Bell, 
  Trash2, ShieldCheck, TrendingUp, AlertTriangle, CheckCircle2, ArrowUpRight
} from 'lucide-react';
import { Order, VitalRecord, RefillReminder } from '../types';

interface UserDashboardProps {
  orders: Order[];
}

export default function UserDashboard({ orders }: UserDashboardProps) {
  
  // Health records state (Initial descriptive values)
  const [vitals, setVitals] = useState<VitalRecord[]>([
    { id: "vit-1", date: "June 10, 2026", type: "Blood Pressure", value: "118/76", notes: "Morning measurement. Feeling completely healthy.", status: "Normal" },
    { id: "vit-2", date: "June 09, 2026", type: "Blood Sugar", value: "142", notes: "Taken 1 hour after dinner.", status: "Warning" },
    { id: "vit-3", date: "June 08, 2026", type: "Body Temperature", value: "98.6", notes: "Post-gym body cooling check.", status: "Normal" },
    { id: "vit-4", date: "June 05, 2026", type: "Heart Rate", value: "82", notes: "Light cardiac fatigue on waking.", status: "Normal" }
  ]);

  // Reminders state
  const [reminders, setReminders] = useState<RefillReminder[]>([
    { id: "rem-1", medicineName: "Pantoprazole Gastro-Resistant 40mg", dosage: "1 Tablet morning before meal", frequency: "Daily", remainingPills: 4, totalPills: 28, nextDoseDate: "June 12, 2026", active: true },
    { id: "rem-2", medicineName: "Organic Multi-Vitamins", dosage: "1 Capsule post dinner", frequency: "Daily", remainingPills: 16, totalPills: 30, nextDoseDate: "June 11, 2026", active: true }
  ]);

  // Modal / Form input states
  const [showVitalForm, setShowVitalForm] = useState(false);
  const [vitalType, setVitalType] = useState<'Blood Pressure' | 'Blood Sugar' | 'Body Temperature' | 'Heart Rate'>('Blood Pressure');
  const [vitalValue, setVitalValue] = useState('');
  const [vitalNotes, setVitalNotes] = useState('');

  const [showReminderForm, setShowReminderForm] = useState(false);
  const [remMedName, setRemMedName] = useState('');
  const [remDosage, setRemDosage] = useState('');
  const [remFreq, setRemFreq] = useState('Daily');
  const [remTotal, setRemTotal] = useState(30);

  // Reminders triggers
  const handleAddVital = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vitalValue.trim()) return;

    // Determine clinical status ranges
    let status: 'Normal' | 'Warning' | 'Alert' = 'Normal';
    const val = parseFloat(vitalValue);

    if (vitalType === 'Blood Sugar') {
      if (val > 150) status = 'Alert';
      else if (val > 115) status = 'Warning';
    } else if (vitalType === 'Body Temperature') {
      if (val > 101) status = 'Alert';
      else if (val > 99.5) status = 'Warning';
    } else if (vitalType === 'Heart Rate') {
      if (val > 100 || val < 50) status = 'Alert';
      else if (val > 88) status = 'Warning';
    }

    const newRecord: VitalRecord = {
      id: `vit-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      type: vitalType,
      value: vitalValue,
      notes: vitalNotes || undefined,
      status
    };

    setVitals([newRecord, ...vitals]);
    setVitalValue('');
    setVitalNotes('');
    setShowVitalForm(false);
  };

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remMedName.trim() || !remDosage.trim()) return;

    const newRem: RefillReminder = {
      id: `rem-${Date.now()}`,
      medicineName: remMedName,
      dosage: remDosage,
      frequency: remFreq,
      remainingPills: remTotal,
      totalPills: remTotal,
      nextDoseDate: new Date(Date.now() + 86400000).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      active: true
    };

    setReminders([...reminders, newRem]);
    setRemMedName('');
    setRemDosage('');
    setShowReminderForm(false);
  };

  // Refill medication simulation
  const handleTriggerRefill = (id: string) => {
    setReminders(prev => prev.map(rem => {
      if (rem.id === id) {
        alert(`📦 SUCCESS: Triggered automatic 28-day refill courier package dispatch for ${rem.medicineName}! Standard payment discounts applied.`);
        return {
          ...rem,
          remainingPills: rem.totalPills
        };
      }
      return rem;
    }));
  };

  const handleDeleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="dashboard-workspace">
      
      {/* Welcome header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="h-14 w-14 rounded-full bg-blue-100 text-blue-600 font-extrabold flex items-center justify-center text-lg select-none">
            JD
          </div>
          <div className="space-y-0.5">
            <h1 className="text-xl font-bold text-slate-800">Welcome back, John Doe</h1>
            <p className="text-xs text-slate-400">MediPicks Premium Patient Account • ID: MP-ACT-9824</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setShowVitalForm(true)}
            className="px-4 py-2 hover:cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-xs font-bold transition flex items-center gap-1"
          >
            <Plus className="h-3.5 w-3.5" /> Log Daily Vitals
          </button>
          
          <button 
            onClick={() => setShowReminderForm(true)}
            className="px-4 py-2 hover:cursor-pointer bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-1"
          >
            <Bell className="h-3.5 w-3.5" /> Setup Dose Alerter
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Order History & Vitals Logger Tracker table */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Vitals Logger & History */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <Activity className="h-4.5 w-4.5 text-blue-600 animate-pulse" /> Daily Health-Vital Logger
              </h3>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Historical Vitals</span>
            </div>

            {/* Micro trends blocks */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Latest BP', value: '118/76', sub: 'Norm mmHg', color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Blood Glucose', value: '142', sub: 'High mg/dL', color: 'text-amber-600 bg-amber-50' },
                { label: 'Temperature', value: '98.6', sub: 'Normal °F', color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Heart Rate', value: '82', sub: 'Normal bpm', color: 'text-emerald-600 bg-emerald-50' }
              ].map((trend, i) => (
                <div key={i} className={`p-3 rounded-xl border border-slate-100 space-y-0.5 text-center ${trend.color}`}>
                  <span className="text-[9px] uppercase tracking-wider block opacity-70 font-semibold">{trend.label}</span>
                  <span className="text-sm font-black font-mono block leading-none">{trend.value}</span>
                  <span className="text-[9px] block opacity-70 font-sans">{trend.sub}</span>
                </div>
              ))}
            </div>

            {/* Log list table */}
            <div className="overflow-x-auto max-h-56 scrollbar-thin">
              <table className="w-full text-xs text-left text-slate-600">
                <thead>
                  <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="px-3 py-2">Date Recorded</th>
                    <th className="px-3 py-2">Vital Parameter</th>
                    <th className="px-3 py-2">Measured Value</th>
                    <th className="px-3 py-2">Notes Brief</th>
                    <th className="px-3 py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {vitals.map(record => (
                    <tr key={record.id} className="hover:bg-slate-50/40">
                      <td className="px-3 py-2.5 font-mono text-slate-400">{record.date}</td>
                      <td className="px-3 py-2.5 font-bold text-slate-800">{record.type}</td>
                      <td className="px-3 py-2.5 font-bold font-mono text-blue-600">{record.value}</td>
                      <td className="px-3 py-2.5 truncate max-w-xs">{record.notes || '--'}</td>
                      <td className="px-3 py-2.5 text-right">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                          record.status === 'Alert' 
                            ? 'bg-rose-100 text-rose-700' 
                            : record.status === 'Warning' 
                            ? 'bg-amber-100 text-amber-700' 
                            : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* ACTIVE DISPATCH LOGS AND ORDERS HISTORY */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <FileText className="h-4.5 w-4.5 text-blue-600" /> Active Prescriptions & Order Dispatch History
            </h3>

            {orders.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No medication orders have been dispatched yet. Complete a shop checkout to build history.
              </div>
            ) : (
              <div className="space-y-4 max-h-72 overflow-y-auto scrollbar-thin">
                {orders.map(order => (
                  <div key={order.id} className="p-4 border border-slate-100 rounded-xl space-y-3 hover:border-slate-200 transition">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-slate-400">{order.date}</span>
                        <span className="text-slate-200">•</span>
                        <span className="text-slate-800 font-bold">Ref: {order.id}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {order.prescriptionVerified ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold uppercase">Prescription Verified</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold uppercase">OTC Checked Clear</span>
                        )}

                        <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold uppercase">{order.status}</span>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-50 border-t border-b border-slate-50 py-2 space-y-1.5 text-xs">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between items-center text-slate-600 py-1 font-medium">
                          <span className="font-semibold text-slate-800">{item.name} <span className="text-slate-400 text-[10px]">x{item.quantity}</span></span>
                          <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium">Payment Protocol: {order.paymentMethod}</span>
                      <span className="font-bold text-slate-800">Total Deducted: <span className="text-blue-600 font-mono">${order.total.toFixed(2)}</span></span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Dashboard Column: Medication Reminders & Refill scheduler */}
        <div className="space-y-6">
          
          {/* Dose Reminder schedule logs */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <Bell className="h-4.5 w-4.5 text-blue-600" /> Active Dose Reminder & Refills
            </h3>

            <div className="space-y-3">
              {reminders.map(rem => {
                const isUrgentRefill = rem.remainingPills <= 4;
                const progressPercentage = (rem.remainingPills / rem.totalPills) * 100;

                return (
                  <div key={rem.id} className="p-3.5 border border-slate-50 hover:border-slate-100 rounded-xl space-y-2.5 bg-slate-50/50">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs leading-none line-clamp-1">{rem.medicineName}</h4>
                        <span className="text-[10px] text-slate-400 font-semibold block uppercase mt-1">Rule: {rem.dosage}</span>
                      </div>
                      
                      <button 
                        onClick={() => handleDeleteReminder(rem.id)}
                        className="p-1 text-slate-300 hover:text-rose-500 rounded hover:cursor-pointer hover:bg-rose-50 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Progress slider representation */}
                    <div className="space-y-1 text-[10px] font-bold uppercase text-slate-400 font-mono">
                      <div className="flex justify-between">
                        <span>Pills Remaining</span>
                        <span className={isUrgentRefill ? 'text-rose-500 font-black animate-pulse' : 'text-slate-600'}>
                          {rem.remainingPills} / {rem.totalPills} left
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${isUrgentRefill ? 'bg-rose-500' : 'bg-blue-600'}`}
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-slate-400">Next dose: <span className="text-slate-700">{rem.nextDoseDate}</span></span>
                      
                      {isUrgentRefill ? (
                        <button
                          onClick={() => handleTriggerRefill(rem.id)}
                          className="px-2 py-1 hover:cursor-pointer bg-rose-500 text-white rounded text-[10px] font-bold uppercase shadow-sm"
                        >
                          Refill Refills
                        </button>
                      ) : (
                        <span className="text-emerald-600 font-bold flex items-center gap-0.5">✓ Checked</span>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* MODAL: DAILY VITAL LOG ENTRY FORM */}
      <AnimatePresence>
        {showVitalForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 max-w-sm w-full space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                <h3 className="font-bold text-slate-800 text-sm">Add New Vital Metric</h3>
                <button onClick={() => setShowVitalForm(false)} className="text-slate-400 hover:text-slate-600 text-lg">×</button>
              </div>

              <form onSubmit={handleAddVital} className="space-y-3.5 text-xs font-semibold text-slate-700">
                <div className="space-y-1">
                  <label className="text-slate-400 uppercase text-[9px] font-bold">Select Parameter</label>
                  <select
                    value={vitalType}
                    onChange={(e) => setVitalType(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                  >
                    <option value="Blood Pressure">Blood Pressure (mmHg)</option>
                    <option value="Blood Sugar">Blood Sugar (mg/dL)</option>
                    <option value="Body Temperature">Body Temperature (°F)</option>
                    <option value="Heart Rate font-mono">Heart Rate (bpm)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 uppercase text-[9px] font-bold">Measured Value</label>
                  <input
                    type="text"
                    required
                    placeholder={
                      vitalType === 'Blood Pressure' ? '120/80' : 
                      vitalType === 'Blood Sugar' ? '98' : 
                      vitalType === 'Body Temperature' ? '98.6' : '72'
                    }
                    value={vitalValue}
                    onChange={(e) => setVitalValue(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 uppercase text-[9px] font-bold">Clinical Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Taken post morning tea, feeling fine."
                    value={vitalNotes}
                    onChange={(e) => setVitalNotes(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold"
                >
                  Confirm Log
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: REMINDER SETUP FORM */}
      <AnimatePresence>
        {showReminderForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 max-w-sm w-full space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                <h3 className="font-bold text-slate-800 text-sm">Add Dose Alerter</h3>
                <button onClick={() => setShowReminderForm(false)} className="text-slate-400 hover:text-slate-600 text-lg">×</button>
              </div>

              <form onSubmit={handleAddReminder} className="space-y-3.5 text-xs font-semibold text-slate-700">
                <div className="space-y-1">
                  <label className="text-slate-400 uppercase text-[9px] font-bold">Medicine Formulation Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Paracetamol BP 500mg"
                    value={remMedName}
                    onChange={(e) => setRemMedName(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 uppercase text-[9px] font-bold">Dosage Instruction</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1 Tablet daily morning post meal"
                    value={remDosage}
                    onChange={(e) => setRemDosage(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase text-[9px] font-bold">Frequency</label>
                    <select
                      value={remFreq}
                      onChange={(e) => setRemFreq(e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Twice Daily">Twice Daily</option>
                      <option value="Weekly">Weekly</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase text-[9px] font-bold">Total Pills Pack</label>
                    <input
                      type="number"
                      required
                      value={remTotal}
                      onChange={(e) => setRemTotal(parseInt(e.target.value) || 30)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold"
                >
                  Create Dose Scheduler
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
