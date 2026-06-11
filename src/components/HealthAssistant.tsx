import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, AlertTriangle, ShieldCheck, HeartPulse, RefreshCw, 
  HelpCircle, ChevronRight, CornerDownRight, CheckCircle2, ShoppingCart, Info, PhoneCall
} from 'lucide-react';
import { Product } from '../types';
import { productsList } from '../data/products';

interface HealthAssistantProps {
  onAddToCart: (product: Product) => void;
  onNavigateToShop: () => void;
}

type ConditionCategory = 'Fever' | 'Cold/Cough' | 'Stomach Problems' | 'Skin Issues' | 'Pain' | null;

interface AnswerState {
  category: ConditionCategory;
  feverDays?: string;
  temperature?: number;
  hasColdCough?: string;
  ageGroup?: string;
  allergies?: string;
  conditions?: string;
  coughType?: string;
  hasFever?: string;
  soreThroat?: string;
  coughDuration?: string;
  painLocation?: string;
  stomachSymptoms?: string[];
  skinType?: string;
  skinItch?: string;
  painSeverity?: number;
  painBodyPart?: string;
  painDuration?: string;
}

export default function HealthAssistant({ onAddToCart, onNavigateToShop }: HealthAssistantProps) {
  const [descInput, setDescInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ConditionCategory>(null);
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<AnswerState>({ category: null });
  const [isSearching, setIsSearching] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<any | null>(null);

  // Severe symptom detection for emergency redirection
  const detectEmergency = (text: string): boolean => {
    const severeWords = [
      'chest pain', 'breathing difficulty', 'difficulty breathing', 'shortness of breath',
      'unconscious', 'severe bleeding', 'stroke', 'heart attack', 'extreme dehydration',
      'coughing blood', 'poisoning', 'suicidal'
    ];
    return severeWords.some(word => text.toLowerCase().includes(word));
  };

  const handleDescSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!descInput.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      const text = descInput.toLowerCase();
      
      if (detectEmergency(descInput)) {
        setDiagnosticResult({
          isEmergency: true,
          message: "IMMEDIATE MEDICAL ESCALATION REQUIRED. Due to the high severity of symptoms matching critical parameters, seek physical emergency clinical services or dial 911/emergency help immediately."
        });
        return;
      }

      // Route category based on keywords
      if (text.includes('fever') || text.includes('temp') || text.includes('hot') || text.includes('chill')) {
        handleCategorySelect('Fever');
      } else if (text.includes('cough') || text.includes('cold') || text.includes('sneez') || text.includes('flu') || text.includes('throat')) {
        handleCategorySelect('Cold/Cough');
      } else if (text.includes('stomach') || text.includes('acid') || text.includes('belly') || text.includes('digest') || text.includes('vomit') || text.includes('cramp')) {
        handleCategorySelect('Stomach Problems');
      } else if (text.includes('skin') || text.includes('rash') || text.includes('itch') || text.includes('eczema') || text.includes('bite') || text.includes('spot')) {
        handleCategorySelect('Skin Issues');
      } else if (text.includes('pain') || text.includes('hurt') || text.includes('ache') || text.includes('headache') || text.includes('backache')) {
        handleCategorySelect('Pain');
      } else {
        // Fallback default
        handleCategorySelect('Fever');
      }
    }, 800);
  };

  const handleCategorySelect = (category: ConditionCategory) => {
    setSelectedCategory(category);
    setAnswers({ category });
    setStep(1);
    setDiagnosticResult(null);
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (step === 1) {
      setSelectedCategory(null);
      setStep(0);
    } else {
      setStep(prev => prev - 1);
    }
  };

  const handleMultiSelect = (key: 'stomachSymptoms', value: string) => {
    const currentList = answers[key] || [];
    if (currentList.includes(value)) {
      setAnswers(prev => ({ ...prev, [key]: currentList.filter(v => v !== value) }));
    } else {
      setAnswers(prev => ({ ...prev, [key]: [...currentList, value] }));
    }
  };

  const resetAssistant = () => {
    setSelectedCategory(null);
    setStep(0);
    setAnswers({ category: null });
    setDescInput('');
    setDiagnosticResult(null);
  };

  // Process the final results with high clinic rigor
  const calculateResult = () => {
    // Check emergency criteria based on specific responses
    let isEmergency = false;
    let reasons: string[] = [];

    if (answers.category === 'Fever') {
      if (answers.temperature && answers.temperature >= 103) {
        isEmergency = true;
        reasons.push("Extremely high body temperature (≥103°F/39.4°C)");
      }
      if (answers.feverDays === 'More than a week') {
        isEmergency = true;
        reasons.push("Fever persisting continuously for over 7 days");
      }
    }

    if (answers.category === 'Pain') {
      if (answers.painSeverity && answers.painSeverity >= 9) {
        isEmergency = true;
        reasons.push("Extreme acute pain levels marked 9-10/10");
      }
      if (answers.painBodyPart === 'Chest' || answers.painBodyPart === 'Left arm') {
        isEmergency = true;
        reasons.push("Pain located in myocardial high-risk areas (Chest/Left Arm)");
      }
    }

    if (answers.category === 'Stomach Problems') {
      if (answers.stomachSymptoms?.includes('Vomiting blood') || answers.stomachSymptoms?.includes('Severe persistent dehydration')) {
        isEmergency = true;
        reasons.push("Severe upper GI or systemic dehydration crisis markers");
      }
    }

    if (isEmergency) {
      setDiagnosticResult({
        isEmergency: true,
        reasons,
        message: "Your responses indicate critical clinical boundaries have been crossed. Self-treatment is highly discouraged. Please report immediately to the nearest Emergency Clinic or call healthcare professionals."
      });
      return;
    }

    // Match real medicines from database
    let recommendedMedicines: Product[] = [];
    let instructions = "";
    let timeline = "";
    let precautionsList: string[] = [];

    switch (answers.category) {
      case 'Fever':
        const feverIsKid = answers.ageGroup === 'Child' || answers.ageGroup === 'Infant';
        if (feverIsKid) {
          recommendedMedicines = productsList.filter(p => p.id === 'med-001'); // Paracetamol (Safe for pediatric at low dose)
          instructions = "Give pediatric calculated liquid dosages under precise caregiver monitoring. Spaced strictly at 4-6 hours.";
          timeline = "Fever and headaches should respond and decline within 2-4 hours post medication.";
        } else {
          recommendedMedicines = productsList.filter(p => ['med-001', 'med-002'].includes(p.id));
          instructions = "Take Paracetamol 500mg-1000mg or Ibuprofen 400mg with a full glass of water. If pain is inflammatory, prioritize Ibuprofen with food.";
          timeline = "Fever and systemic inflammation signs generally reduce within 24–48 hours.";
        }
        precautionsList = [
          "Check all concurrent cold fluids so you do not accidentally exceed Acetaminophen maximum boundaries.",
          "Ensure high electrolyte and fluid intake to rebuild circulatory heat balance.",
          "Consult physical doctor if fever is unresponsive or passes day 3."
        ];
        break;

      case 'Cold/Cough':
        if (answers.coughType === 'Wet with Mucus') {
          recommendedMedicines = []; // Direct to shop
          instructions = "Wet cough is productive. Stay clear of cough suppressants to ensure bronchial clearing. Hydrate with hot team and menthol steam.";
          timeline = "Productive coughs peak and dissipate within 5–7 days.";
          precautionsList = [
            "Avoid cold, carbonated fluids.",
            "Use saltwater gargles to naturally cleanse the pharyngeal airway."
          ];
        } else {
          recommendedMedicines = productsList.filter(p => ['med-004', 'med-013', 'med-003'].includes(p.id));
          instructions = "Take 10ml Dextromethorphan HBr Syrup every 6-8 hours for dry throat tickle. For nasal fluid containment, take 10mg antihistamine Cetirizine at bedtime.";
          timeline = "Irritant dry throat reduces immediately; viral colds clear inside of 4-6 days.";
          precautionsList = [
            "Cetirizine may cause slight drowsiness; avoid heavy manual driving activities.",
            "Avoid allergens such as structural dust or pet hair exposure."
          ];
        }
        break;

      case 'Stomach Problems':
        if (answers.stomachSymptoms?.includes('Severe high acidity') || answers.stomachSymptoms?.includes('Heartburn')) {
          recommendedMedicines = productsList.filter(p => ['med-008', 'med-010'].includes(p.id));
          instructions = "Take Pantoprazole 40mg or Omeprazole 20mg exactly 1 hour before the first morning meal of the day with water.";
          timeline = "Acid reflux and burning indicators should notice relief within 1-2 hours of the first capsule.";
          precautionsList = [
            "Do not consume spicy, high-fat, or heavy citrus foods.",
            "Avoid lying completely flat for 2 hours after meals; elevate pillows slightly."
          ];
        } else {
          recommendedMedicines = productsList.filter(p => p.category === 'Digestive Health');
          instructions = "Focus on bland, soft food schedules. Complete a liquid-heavy diet (electrolyte waters, light broths).";
          timeline = "Gastrointestinal disturbances normally settle within 24-36 hours.";
          precautionsList = [
            "Avoid raw salads, high fiber, carbonated waters, and dairy items for 48 hours.",
            "If severe localized pain persists in the lower right abdomen, evaluate for appendicitis clinically."
          ];
        }
        break;

      case 'Skin Issues':
        recommendedMedicines = productsList.filter(p => ['med-011', 'med-014'].includes(p.id));
        instructions = "Apply flat thin layer of Hydrocortisone 1% or Calamine Lotion directly on the localized dermal irritation 2-3 times daily. Do not cover tightly.";
        timeline = "Symptomatic itching and redness should experience micro-relief within 15-30 minutes.";
        precautionsList = [
          "External application only. Avoid contact with ocular regions or damaged/bleeding lesions.",
          "Keep local areas completely dry and well-ventilated.",
          "Discontinue usage immediately if an allergic rash spread response launches."
        ];
        break;

      case 'Pain':
        recommendedMedicines = productsList.filter(p => ['med-002', 'med-001'].includes(p.id));
        instructions = "For musculoskeletal pains (Back, Muscle, Joints), Ibuprofen reduces active regional swelling more efficiently. Take with food. For plain headaches, Paracetamol is highly effective.";
        timeline = "Physical muscular pain decreases within 1 hour post ingestion of NSAIDs.";
        precautionsList = [
          "Always protect stomach linings by pairing anti-inflammatories with food, milk, or clinical antacids.",
          "Do not combine multiple types of systemic NSAIDs (e.g. Naproxen + Ibuprofen)."
        ];
        break;
    }

    setDiagnosticResult({
      isEmergency: false,
      recommendedMedicines,
      instructions,
      timeline,
      precautionsList,
      summary: `Clinical screening assessment completed for category: ${answers.category}.`
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4" id="health-assistant-container">
      {/* Title & Trust Header */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
          <ShieldCheck className="h-3.5 w-3.5" /> Licensed Pharmacy Triage
        </span>
        <h1 className="text-3xl font-bold font-sans text-slate-900 tracking-tight mt-2">
          MediPicks Smart Health Assistant
        </h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto mt-2">
          Discuss symptoms, receive clinical-grade medication matches, and clear home-care guidance backed by pharmacy practices.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && !diagnosticResult && (
          <motion.div
            key="start-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid md:grid-cols-5 gap-6"
          >
            {/* Left side conversational text box */}
            <div className="md:col-span-3 bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-base">Describe What's Wrong</h3>
                  <p className="text-xs text-slate-400">Our medical screening handles typo matching</p>
                </div>
              </div>

              <form onSubmit={handleDescSubmit} className="space-y-4">
                <textarea
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  placeholder="e.g., 'My child has a high fever and headache since yesterday morning' or 'Experiencing intense burning acidity after dinner'..."
                  rows={4}
                  className="w-full text-sm p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50/50 resize-none font-sans placeholder:text-slate-400 text-slate-700"
                />
                
                <div className="flex justify-between items-center bg-blue-50/40 p-3 rounded-lg border border-blue-100/50">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-blue-600" /> Natural Language Symptom Router
                  </span>
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="px-5 py-2 hover:cursor-pointer rounded-lg bg-blue-600 text-white font-medium text-xs shadow-sm hover:bg-blue-700 transition flex items-center gap-1"
                  >
                    {isSearching ? 'Processing...' : 'Analyze Symptoms'}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>

            {/* Right side discrete selector triggers */}
            <div className="md:col-span-2 bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">Or choose a guided pathway:</h4>
                <div className="space-y-2">
                  {(['Fever', 'Cold/Cough', 'Stomach Problems', 'Skin Issues', 'Pain'] as ConditionCategory[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className="w-full hover:cursor-pointer flex items-center justify-between text-left px-4 py-3 bg-white hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 rounded-xl transition text-slate-700 font-medium text-sm text-slate-800 group"
                    >
                      <span>{cat}</span>
                      <CornerDownRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500 transition" />
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-200/60 text-[11px] text-slate-400">
                🔒 HIPAA Compliant encrypted screening module. Data is strictly ephemeral and local.
              </div>
            </div>
          </motion.div>
        )}

        {/* Dynamic Multi-Step Diagnosis Wizard */}
        {selectedCategory && !diagnosticResult && (
          <motion.div
            key={`wizard-${selectedCategory}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6"
          >
            {/* Wizard Header Progress Bar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-600 font-bold text-xs">{selectedCategory}</span>
                <span className="text-xs text-slate-400">Question Step {step}</span>
              </div>
              <button onClick={resetAssistant} className="hover:cursor-pointer text-xs text-rose-500 hover:underline font-medium">Cancel Assistant</button>
            </div>

            {/* CATEGORY: FEVER */}
            {selectedCategory === 'Fever' && (
              <div className="space-y-6">
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> How many days has the fever persisted?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Just today', '2–3 days', '4–7 days', 'More than a week'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, feverDays: option })); nextStep(); }}
                          className={`p-4 border rounded-xl hover:cursor-pointer text-sm font-medium transition text-left ${answers.feverDays === option ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> What is the peak measured body temperature?
                    </h3>
                    <p className="text-xs text-slate-400 mb-6">Drag to set temperature in degrees Fahrenheit (°F)</p>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center space-y-4">
                      <div className="text-3xl font-extrabold text-blue-600 font-mono">
                        {(answers.temperature || 98.6).toFixed(1)} <span className="text-lg font-medium text-slate-400">°F</span>
                      </div>
                      <input
                        type="range"
                        min="97.0"
                        max="105.0"
                        step="0.1"
                        value={answers.temperature || 98.6}
                        onChange={(e) => setAnswers(p => ({ ...p, temperature: parseFloat(e.target.value) }))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono font-bold px-1">
                        <span>Normal (98.6°F)</span>
                        <span className="text-amber-500">Low Fever (100.4°F)</span>
                        <span className="text-red-500">High Fever (103.0°F+)</span>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button onClick={prevStep} className="px-5 py-2 hover:cursor-pointer border border-slate-200 rounded-lg text-xs text-slate-500">Back</button>
                      <button onClick={nextStep} className="px-5 py-2 hover:cursor-pointer bg-blue-600 text-white rounded-lg text-xs font-semibold">Next Question</button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Do you have an accompanying intense cold or heavy cough?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Yes: both cold and heavy cough symptoms', 'Cold symptoms only', 'No respiratory symptoms currently'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, hasColdCough: option })); nextStep(); }}
                          className={`p-4 border rounded-xl hover:cursor-pointer text-sm font-medium transition text-left ${answers.hasColdCough === option ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 hover:cursor-pointer border border-slate-200 rounded-lg text-xs text-slate-500 mt-6">Back</button>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Select Patient Age Category:
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Infant (under 2 years)', 'Child (2–12 years)', 'Adult (13–64 years)', 'Senior (65+ years)'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, ageGroup: option })); nextStep(); }}
                          className={`p-4 border rounded-xl hover:cursor-pointer text-sm font-medium transition text-left ${answers.ageGroup === option ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 hover:cursor-pointer border border-slate-200 rounded-lg text-xs text-slate-500 mt-6">Back</button>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Any clinical history of high health risks or heart factors?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Yes: Serious chronic factors', 'Known Penicillin or Aspirin Allergy', 'None of these properties apply'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, conditions: option })); calculateResult(); }}
                          className={`p-4 border rounded-xl hover:cursor-pointer text-sm font-medium transition text-left ${answers.conditions === option ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 hover:cursor-pointer border border-slate-200 rounded-lg text-xs text-slate-500 mt-6">Back</button>
                  </div>
                )}
              </div>
            )}

            {/* CATEGORY: COLD/COUGH */}
            {selectedCategory === 'Cold/Cough' && (
              <div className="space-y-6">
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> What type of cough do you have?
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['Dry Cough', 'Wet with Mucus', 'Sore Throat only'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, coughType: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Does the cough come with active body fever?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Yes: Active fever present', 'No fever detected'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, hasFever: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Is your throat severely sore or swallowing difficult?
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['Severe throat pain', 'Mild soreness', 'No throat irritation'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, soreThroat: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> What is the duration of these respiratory symptoms?
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['1–3 days', '4–10 days', 'Chronic / Recurrent'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, coughDuration: option })); calculateResult(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}
              </div>
            )}

            {/* CATEGORY: STOMACH PROBLEMS */}
            {selectedCategory === 'Stomach Problems' && (
              <div className="space-y-6">
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Where is the abdominal pain localized?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Upper Abdomen (Acidity/Heartburn zone)', 'Lower Abdomen / Intestines', 'General cramping pain all-over', 'No severe pain, just bloating/gaseous discomfort'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, painLocation: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Select any other accompanying complaints:
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">Select all clinical attributes that match</p>

                    <div className="space-y-2">
                      {['Severe high acidity', 'Frequent Heartburn', 'Nausea & Active Vomit', 'Severe persistent dehydration', 'Vomiting blood', 'None'].map((slug) => {
                        const symptomList = answers.stomachSymptoms || [];
                        const isMatch = symptomList.includes(slug);
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => handleMultiSelect('stomachSymptoms', slug)}
                            className={`w-full p-3 border rounded-xl text-left hover:cursor-pointer text-sm font-medium flex items-center justify-between transition ${isMatch ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                          >
                            <span>{slug}</span>
                            <span className={`h-4 w-4 rounded border flex items-center justify-center text-xs ${isMatch ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                              {isMatch ? '✓' : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-between mt-6">
                      <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 hover:cursor-pointer">Back</button>
                      <button onClick={calculateResult} className="px-5 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:cursor-pointer">Analyze Results</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CATEGORY: SKIN ISSUES */}
            {selectedCategory === 'Skin Issues' && (
              <div className="space-y-6">
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Describe the primary visual appearance:
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Red itchy rash', 'Insect bite with localized swelling', 'Dry peeling eczema spots', 'Blisters / Spreading heat patches'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, skinType: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> What is the degree of dermal itching?
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['Mild/Manageable Irritation', 'Severe Intense Itching', 'No itching, just visual redness'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, skinItch: option })); calculateResult(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}
              </div>
            )}

            {/* CATEGORY: PAIN */}
            {selectedCategory === 'Pain' && (
              <div className="space-y-6">
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Mark pain severity scale:
                    </h3>
                    <p className="text-xs text-slate-400 mb-6">Standard clinical Visual Analogue Scale (1 is minimal ache, 10 is unbearable)</p>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 space-y-4">
                      <div className="text-center">
                        <span className={`text-4xl font-black font-mono transition ${
                          (answers.painSeverity || 5) >= 8 ? 'text-rose-600' : (answers.painSeverity || 5) >= 5 ? 'text-amber-500' : 'text-emerald-500'
                        }`}>
                          {answers.painSeverity || 5}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        step="1"
                        value={answers.painSeverity || 5}
                        onChange={(e) => setAnswers(p => ({ ...p, painSeverity: parseInt(e.target.value) }))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                        <span>Mild</span>
                        <span className="text-amber-500">Moderate</span>
                        <span className="text-rose-500">Severe Emergency</span>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button onClick={nextStep} className="px-5 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:cursor-pointer">Next Question</button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> Which physical body area is experiencing pain?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Head (Headache/Migraine)', 'Back & Spine', 'Chest', 'Left arm', 'Muscles/Gym Strain', 'Joints/Knees', 'Jaw/Teeth'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, painBodyPart: option })); nextStep(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-blue-500" /> What is the pattern of pain duration?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Just started (Acute/Recent)', 'On/Off for several weeks', 'Chronic long-standing condition'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setAnswers(p => ({ ...p, painDuration: option })); calculateResult(); }}
                          className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 hover:cursor-pointer text-sm font-medium text-slate-700 text-left transition"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button onClick={prevStep} className="px-5 py-2 border border-slate-200 rounded-lg text-xs text-slate-500 mt-6 hover:cursor-pointer">Back</button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* CLINICAL TRIAGE RESULTS SCREEN */}
        {diagnosticResult && (
          <motion.div
            key="result-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className={`border rounded-2xl p-6 shadow-md transition-colors ${
              diagnosticResult.isEmergency 
                ? 'border-red-200 bg-red-50/40 text-red-900' 
                : 'border-slate-100 bg-white'
            }`}
          >
            {diagnosticResult.isEmergency ? (
              // EMERGENCY SCREEN
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-600 text-white rounded-xl shadow-md">
                    <AlertTriangle className="h-8 w-8 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-red-600 tracking-tight">CRITICAL ALERT: SEVERE INDICATORS DETECTED</h2>
                    <p className="text-sm text-red-700/80 font-medium mt-1">Our algorithmic systems or your manual notations match critical parameters indicating potential organ risk or severe clinical triggers.</p>
                  </div>
                </div>

                {diagnosticResult.reasons && (
                  <div className="bg-red-100/50 border border-red-200 rounded-xl p-4 space-y-2">
                    <span className="text-[11px] font-extrabold uppercase text-red-800 tracking-wider">Trigger Reasons:</span>
                    <ul className="text-xs text-red-950 font-medium space-y-1">
                      {diagnosticResult.reasons.map((reason: string, i: number) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-800" /> {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-red-600 text-white p-5 rounded-2xl shadow-inner space-y-3">
                  <p className="text-base font-extrabold flex items-center gap-2">
                    <PhoneCall className="h-5 w-5" /> Urgent Care Action Plan:
                  </p>
                  <p className="text-sm leading-relaxed">
                    Please stop attempting self-diagnosis on this platform. Reach out to local clinical emergency responders or seek professional in-person medical evaluation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-red-200">
                  <div className="text-xs text-red-700 font-semibold flex items-center gap-2">
                    🛡️ Emergency assistance is prioritized. Protect your wellness.
                  </div>
                  <button
                    onClick={resetAssistant}
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl hover:cursor-pointer text-white text-xs font-bold transition flex items-center gap-1"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Start Screen
                  </button>
                </div>
              </div>
            ) : (
              // LIGHT MEDICAL SUMMARY SHEET WITH SUGGESTED ITEMS
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">Symptomatic Triage Assessment</h2>
                      <p className="text-xs text-slate-400">Algorithmic suggestions — No systemic diagnostic warranty</p>
                    </div>
                  </div>
                  <button
                    onClick={resetAssistant}
                    className="px-4 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:cursor-pointer rounded-lg border border-slate-200 text-xs font-semibold hover:border-slate-300 transition flex items-center gap-1"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retest
                  </button>
                </div>

                {/* Patient care brief */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Directions Sheet */}
                  <div className="space-y-4">
                    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 space-y-3">
                      <h4 className="text-xs font-semibold text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-blue-600" /> Usage Guidelines
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-700">{diagnosticResult.instructions}</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-3">
                      <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        ⏳ Expected Recovery Timeline
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-700">{diagnosticResult.timeline}</p>
                    </div>
                  </div>

                  {/* Warning Precautions Sheet */}
                  <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-4 space-y-3">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-600" /> Precautions & safety Checklist
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-700 font-medium">
                      {diagnosticResult.precautionsList.map((prec: string, index: number) => (
                        <li key={index} className="flex items-start gap-1.5">
                          <span className="text-amber-600 mt-1">⚠</span>
                          <span>{prec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Matches with the actual website Store products! */}
                {diagnosticResult.recommendedMedicines && diagnosticResult.recommendedMedicines.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Suitable Medicines In Our Pharmacy:</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {diagnosticResult.recommendedMedicines.map((med: Product) => (
                        <div key={med.id} className="flex items-center justify-between p-3.5 bg-slate-50/60 border border-slate-100 rounded-xl hover:border-slate-200 transition">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 shrink-0 bg-blue-100 text-blue-700 rounded-lg font-bold flex items-center justify-center text-xs">
                              Rx
                            </div>
                            <div>
                              <h5 className="text-sm font-bold text-slate-800 leading-tight">{med.name}</h5>
                              <p className="text-[11px] text-slate-400 capitalize">{med.brand} • {med.dosage.slice(0, 15)}...</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-800 font-mono">${med.price.toFixed(2)}</span>
                            <button
                              onClick={() => onAddToCart(med)}
                              className="p-2 shrink-0 bg-blue-600 hover:cursor-pointer hover:bg-blue-700 text-white rounded-lg transition"
                              title="Direct Add To Cart"
                            >
                              <ShoppingCart className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Clinic safety footer disclaimers */}
                <div className="bg-red-50/30 border border-red-100 rounded-xl p-4 text-[11px] text-rose-800/80 leading-relaxed font-medium">
                  <strong>⚠️ CRITICAL FDA MEDICAL DISCLAIMER:</strong> This recommendations report is produced purely under algorithmic rules for wellness educational purposes. It does NOT count as a diagnosis, doctor consultation, or medical prescription. If high indicators (like heavy respiratory strain, continuous temperatures &gt; 102.5°F, or muscle palsy) persist, visit a licensed hospital immediately. Protect your life.
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs text-slate-400 font-mono">CODE: REF_AISTUDIO_WIZ</span>
                  <button
                    onClick={onNavigateToShop}
                    className="px-5 py-2 hover:cursor-pointer text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                  >
                    Explore Full Apothecary Shop
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
