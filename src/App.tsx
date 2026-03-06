import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2, ChevronLeft, MoreHorizontal, User, AlertCircle, BadgeCheck } from 'lucide-react';

// ============================================================================
// 🛠️ GOOGLE FORM CONFIGURATION
// ============================================================================
// 1. Create a Google Form with your desired questions.
// 2. Click "Send" -> "Link" -> Copy the link and open it in an incognito window.
// 3. Right-click the page and select "Inspect" to open Developer Tools.
// 4. Search (Ctrl+F / Cmd+F) for "<form action=". Copy that URL and paste it below.
//    It should look like: https://docs.google.com/forms/d/e/.../formResponse
const GOOGLE_FORM_ACTION_URL = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSc0P-sM9O6dca-XiiCXBGuFUAmBgu0CvfIf3x7xBvD_KDlNSw/formResponse";
// 5. For each question, inspect the input field and find its "name" attribute.
//    It will look like "entry.123456789". Paste those IDs below.
const FORM_FIELDS = [
  {
    id: "name",
    label: "Full Name",
    type: "text",
    googleEntryId: "entry.165768444",
    placeholder: "Full Name",
    required: true,
  },
  {
    id: "password",
    label: "Password",
    type: "email",
    googleEntryId: "entry.43905251",
    placeholder: "Password",
    required: true,
  },
  {
    id: "ountry",
    label: "Country",
    type: "select",
    googleEntryId: "entry.111111111",
    options: ["India", "USA", "France", "Pakistan"],
    required: true,
  },
  {
    id: "message",
    label: "Project Details",
    type: "textarea",
    googleEntryId: "entry.1557830715",
    placeholder: "Tell us about you in 2-3 lines...",
    required: true,
  }
];
// ============================================================================

export default function App() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isConfigured = GOOGLE_FORM_ACTION_URL !== "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!isConfigured) {
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
      return;
    }

    const urlParams = new URLSearchParams();
    
    FORM_FIELDS.forEach(field => {
      if (formData[field.id]) {
        urlParams.append(field.googleEntryId, formData[field.id]);
      }
    });

    try {
      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: urlParams.toString(),
      });
      
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (err) {
      console.error("Error submitting form", err);
      setError("Something went wrong. Please try again later.");
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({});
    setIsSuccess(false);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center sm:p-4 font-sans text-stone-900">
      <div className="w-full max-w-[400px] bg-white sm:rounded-[2.5rem] sm:shadow-2xl sm:border border-stone-200 overflow-hidden h-screen sm:h-[850px] flex flex-col relative">
        
        {/* Generic App Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100 bg-white/80 backdrop-blur-md sticky top-0 z-20">
          <button className="p-1.5 -ml-1.5 hover:bg-stone-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-stone-900" />
          </button>
          <span className="font-semibold text-stone-900 text-sm tracking-tight">Service Request</span>
          <button className="p-1.5 -mr-1.5 hover:bg-stone-100 rounded-full transition-colors">
            <MoreHorizontal className="w-6 h-6 text-stone-900" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-8">
          
          {!isConfigured && (
            <div className="m-4 bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2 text-amber-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <div>
                <p className="font-semibold mb-0.5">Setup Required</p>
                <p>Demo mode active. Update <code className="bg-amber-100 px-1 rounded">GOOGLE_FORM_ACTION_URL</code> in App.tsx to connect.</p>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col items-center justify-center text-center px-6 py-20"
              >
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-2xl font-semibold mb-2 tracking-tight">Request Sent</h2>
                <p className="text-stone-500 text-sm mb-8">
                  Thanks for reaching out! We'll review your details and get back to you soon.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Profile Section */}
                <div className="flex flex-col items-center pt-6 pb-6 px-4">
                  <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-3 border border-stone-200 overflow-hidden">
                    <User className="w-8 h-8 text-stone-400" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <h1 className="font-semibold text-lg text-stone-900 tracking-tight">@your_account</h1>
                    <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-500/10" />
                  </div>
                  <p className="text-sm text-stone-500 mt-1 text-center max-w-[280px]">
                    Please fill out the form below to request our services.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-5 space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </div>
                  )}

                  {FORM_FIELDS.map((field) => (
                    <div key={field.id} className="flex flex-col">
                      <label htmlFor={field.id} className="text-xs font-semibold text-stone-700 mb-1.5 ml-1">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      
                      {field.type === 'textarea' ? (
                        <textarea
                          id={field.id}
                          name={field.id}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={formData[field.id] || ''}
                          onChange={handleChange}
                          rows={3}
                          className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-sm placeholder:text-stone-400"
                        />
                      ) : field.type === 'select' ? (
                        <div className="relative">
                          <select
                            id={field.id}
                            name={field.id}
                            required={field.required}
                            value={formData[field.id] || ''}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none text-sm text-stone-900"
                          >
                            <option value="" disabled>Select an option</option>
                            {field.options?.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        </div>
                      ) : (
                        <input
                          type={field.type}
                          id={field.id}
                          name={field.id}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={formData[field.id] || ''}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm placeholder:text-stone-400"
                        />
                      )}
                    </div>
                  ))}

                  <div className="pt-4 pb-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        "Submit Request"
                      )}
                    </button>
                    <p className="text-center text-[10px] text-stone-400 mt-4">
                      Your information is secure and will not be shared.
                    </p>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
