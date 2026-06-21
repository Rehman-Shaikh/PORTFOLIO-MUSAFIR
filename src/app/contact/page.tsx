"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, Phone, MessageSquare, Code2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // Direct local Resend API endpoint configuration fetch
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json" 
        },
        body: JSON.stringify({ 
          name: name, 
          email: email, 
          message: message 
        }),
      });

      // Response status status rules processing 
      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        console.error("Resend Local Route Error Status:", response.status);
        setStatus("error");
      }
    } catch (error) {
      console.error("Resend Frontend Transmission Crash:", error);
      setStatus("error");
    }
  };

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* PAGE TITLE HEADER */}
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Connect & Inquire
          </motion.h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* TWO-COLUMN BALANCE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT COLUMN: MUSAFIR ALI DIRECT CHANNELS */}
          <div className="lg:col-span-1 space-y-4 w-full">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-1">
              Direct Academic Contact
            </p>
            
            {/* Phone Card */}
            <a href="tel:+917800552294" className="block group">
              <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_30px_-8px_rgba(59,130,246,0.15)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4">
                <div className="p-3 bg-green-500/10 text-green-600 rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Call Musafir</h4>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors">+91 7800552294</p>
                </div>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a href="https://wa.me/917800552294" target="_blank" rel="noopener noreferrer" className="block group">
              <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_30px_-8px_rgba(59,130,246,0.15)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 rounded-xl">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">WhatsApp</h4>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors">Instant Chat</p>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a href="mailto:manamusafirali9074@gmail.com" className="block group">
              <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-2xl shadow-[0_8px_20px_-6px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_30px_-8px_rgba(59,130,246,0.15)] hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden w-full">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Academic Mail</h4>
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors truncate">manamusafirali9074@gmail.com</p>
                </div>
              </div>
            </a>
          </div>

          {/* RIGHT COLUMN: LEAD MANAGEMENT DEV BOX BOARD */}
          <div className="lg:col-span-2 space-y-4 w-full">
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-md space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Requirements Submitted!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
                  Your project details have been safely transmitted. The development engine will review your submission and connect with you shortly.
                </p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <div className="space-y-4 w-full">
                
                {/* PROMPT BOX WITHOUT GRADIENT WARNING */}
                <div className="p-4 bg-gray-100/70 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    <strong>Want a custom web asset?</strong> Drop your specifications below to route your project directly into the creative pipeline.
                  </div>
                </div>

                {/* MAIN ENTRY FORM */}
                <motion.form 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="p-6 sm:p-8 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl space-y-5 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.06)] dark:shadow-[0_15px_35px_-12px_rgba(0,0,0,0.4)]"
                >
                  {status === "error" && (
                    <div className="p-3 text-xs bg-red-500/10 text-red-600 border border-red-500/20 rounded-xl font-medium">
                      Submission error. Please ensure local server connection and retry.
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Your Name / Organization</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100"
                      placeholder="Name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Contact Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100"
                      placeholder="name@example.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block">Website Requirements & Details</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none text-gray-900 dark:text-gray-100"
                      placeholder="Describe your design architecture layout rules or platform expectations..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white text-sm font-bold rounded-xl transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    {status === "loading" ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Custom Website Build</span>
                      </>
                    )}
                  </button>
                </motion.form>
                
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}