"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Phone, Package, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";


interface FormData {
  name: string;
  phone: string;
  product: string;
}

interface Message {
  type: "success" | "error";
  text: string;
}

export default function ProfessionalOrderForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    product: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<Message | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE"; 

    try {
      // Note: 'no-cors' mode results in an opaque response, 
      // which always triggers success even if it fails on server.
      // Better to handle CORS in Google Apps Script.
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setMessage({ type: "success", text: "ধন্যবাদ! আপনার অর্ডারটি সফলভাবে আমাদের কাছে পৌঁছেছে।" });
      setFormData({ name: "", phone: "", product: "" });
    } catch (error) {
      setMessage({ type: "error", text: "দুঃখিত, সংযোগ বিচ্ছিন্ন হয়েছে। আবার চেষ্টা করুন।" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden"
      >
        {/* Header Section */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">অর্ডার কনফার্ম করুন</h2>
          <p className="text-emerald-50 opacity-90">নিচের তথ্যগুলো সঠিকভাবে পূরণ করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={16} className="text-emerald-500" /> আপনার নাম
            </label>
            <input
              type="text"
              required
              placeholder="উদা: আব্দুল্লাহ আল মামুন"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-transparent transition-all outline-none text-gray-800"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Phone size={16} className="text-emerald-500" /> ফোন নম্বর
            </label>
            <input
              type="tel"
              required
              pattern="[0-9]{11}"
              placeholder="উদা: 017XXXXXXXX"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-transparent transition-all outline-none text-gray-800"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          {/* Product Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Package size={16} className="text-emerald-500" /> পণ্যের নাম
            </label>
            <input
              type="text"
              required
              placeholder="উদা: ব্ল্যাক কটন টি-শার্ট"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-transparent transition-all outline-none text-gray-800"
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full group relative flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-emerald-200 active:scale-95"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                অর্ডার সম্পন্ন করুন
              </>
            )}
          </button>
        </form>

        {/* Feedback Messages */}
        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`px-8 pb-8`}
            >
              <div className={`flex items-center gap-3 p-4 rounded-xl border ${
                message.type === "success" 
                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                  : "bg-red-50 text-red-700 border-red-100"
              }`}>
                {message.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                <span className="text-sm font-medium">{message.text}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}