import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PhoneCall, Mail, Clock, HelpCircle, ChevronRight, ChevronDown, 
  Send, ShieldAlert, MessageSquare, ShieldCheck, UserCheck 
} from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export default function ContactView() {
  // Form submission state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  // Active FAQ accordion state
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  // Live Chat simulation state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatLogs, setChatLogs] = useState<Array<{ sender: 'user' | 'pharmacist', text: string }>>([
    { sender: 'pharmacist', text: "Hello! Thank you for consulting MediPicks live support. I am Dr. Jenkins, PharmD. How can I assist you with your prescriptions or medications today?" }
  ]);
  const [chatInput, setChatInput] = useState('');

  const faqs: FAQItem[] = [
    {
      q: "How fast will my medication orders be delivered?",
      a: "Orders completed before 2:00 PM are packaged and handed to high-speed courier modules same-day. Expected deliveries take 1-2 business days with temperature-controlled shipping vectors."
    },
    {
      q: "Are the medicines sold on MediPicks legal and certified?",
      a: "Yes, 100%. MediPicks operates in strict coordination with licensed physical pharmacies. Every batch of medication undergoes clinical compliance tracking and bears dynamic wholesale seals."
    },
    {
      q: "What count as a valid doctor prescription?",
      a: "A valid prescription must bear the licensed clinician's signature, registration seal, date (issued within the last 6 months), patient's legal name, and clear dosage volume declarations."
    },
    {
      q: "What is your refund policy if a prescription gets rejected by the pharmacist?",
      a: "If our in-house pharmacist determines your uploaded document is expired, invalid, or mismatched, we hold the order and attempt clinical callback. If unresolved, a 100% full refund is issued immediately."
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSent(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 2000);
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatLogs(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    // Simulated pharmacist clinical response
    setTimeout(() => {
      let reply = "I understand your inquiry. That formulation is standard, but please double-check your clinical dosage frequency or existing conditions so we can review this safely first.";
      if (userMsg.toLowerCase().includes('delivery') || userMsg.toLowerCase().includes('order')) {
        reply = "For active delivery verification, please share your MP Order ID. Our administrative logistics track these instantly.";
      } else if (userMsg.toLowerCase().includes('fever') || userMsg.toLowerCase().includes('pain')) {
        reply = "For fever symptoms, I strongly advise referring to our Smart Health Assistant tab. It carries structured dosage parameters and emergency checkpoints!";
      } else if (userMsg.toLowerCase().includes('allergy') || userMsg.toLowerCase().includes('expired')) {
        reply = "If you encounter an unexpected dermal allergy or rash, please discontinue usage immediately and consult a physical urgent clinic.";
      }
      setChatLogs(prev => [...prev, { sender: 'pharmacist', text: reply }]);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12" id="contact-workspace">
      
      {/* Title */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
          <Clock className="h-3.5 w-3.5" /> 24/7 Clinical Helpdesk
        </span>
        <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight mt-2">
          Contact Our Pharmacist Staff
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">Have queries about prescription approvals, formulations, or courier delivery metrics? Our licensed board is standing by.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Accordion FAQs and Hotline channels */}
        <div className="md:col-span-7 space-y-6">
          
          {/* Accordion FAQ card */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <HelpCircle className="h-4.5 w-4.5 text-blue-600" /> Frequently Answered Inquiries
            </h3>

            <div className="space-y-2">
              {faqs.map((faq, idx) => {
                const isOpen = openFAQ === idx;
                return (
                  <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFAQ(isOpen ? null : idx)}
                      className="w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 hover:cursor-pointer text-left flex items-center justify-between text-xs font-bold text-slate-800 transition"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4 text-slate-400" />}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 py-3 text-xs leading-relaxed text-slate-500 bg-white border-t border-slate-50">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Telephone support list */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/10 rounded-full">
                <PhoneCall className="h-5 w-5 text-white" />
              </div>
              <div className="text-center sm:text-left space-y-0.5">
                <span className="text-[10px] text-blue-200 block font-mono font-bold uppercase tracking-wider">Emergency Pharmacist Hotline</span>
                <span className="text-base font-extrabold">+1 (800) MEDI-PICKS</span>
              </div>
            </div>
            <div className="text-xs font-semibold px-4 py-1.5 bg-black/15 text-white/90 rounded-lg">
              ⏰ Average Wait Time: &lt; 2 mins
            </div>
          </div>

        </div>

        {/* Right Side: Inquiry Contact Form */}
        <div className="md:col-span-5">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-50">
              <Mail className="h-4.5 w-4.5 text-blue-600" /> Send Offline Message
            </h3>

            {isSent ? (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-6 rounded-xl text-center space-y-3">
                <ShieldCheck className="h-10 w-10 text-emerald-600 mx-auto animate-bounce" />
                <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">We have cataloged your support card. A certified pharmacist will review and email you back within 6 hours.</p>
                <button 
                  onClick={() => setIsSent(false)}
                  className="px-4 py-1.5 border border-emerald-300 text-emerald-800 rounded-lg hover:bg-emerald-100/50 transition text-xs font-bold"
                >
                  Write Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-medium text-slate-700">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-slate-400">FullName / Physician Tag</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe, RN"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-slate-400">E-Mail Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. medical@client.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Clinical Query details</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your inquiry about dosage forms, interactions, bulk vitamins supply pricing, or shipment tracking..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 hover:cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  Submit Inquiry Ticket <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

      {/* Floating Messenger Simulated Trigger widgets */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="hover:cursor-pointer p-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center animate-pulse"
          title="Consult Live Pharmacist"
        >
          <MessageSquare className="h-6 w-6" />
        </button>

        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-80 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col z-50">
            <div className="bg-teal-600 text-white p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-bold text-xs">Chat with Dr. Jenkins, PharmD</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white hover:text-slate-200 text-sm">×</button>
            </div>
            
            <div className="p-3 h-64 overflow-y-auto space-y-3 bg-slate-50 flex flex-col">
              {chatLogs.map((log, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] text-xs p-2.5 rounded-xl ${
                    log.sender === 'user'
                      ? 'bg-blue-600 text-white self-end rounded-br-none'
                      : 'bg-white border border-slate-100 text-slate-700 self-start rounded-bl-none'
                  }`}
                >
                  {log.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleChatSend} className="p-2 border-t border-slate-200 flex gap-1.5 bg-white">
              <input
                type="text"
                placeholder="Ask clinical queries..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-700"
              />
              <button 
                type="submit"
                className="px-3 bg-teal-600 text-white rounded-lg text-xs font-bold"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  );
}
