import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  onSuccessMessage?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  onSuccessMessage = 'Thank you. Your project enquiry has been received by our estimating and delivery team. We will review your brief and contact you promptly.'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'Heritage Restoration & Conservation',
    projectLocation: '',
    estimatedScope: 'Under $500k',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate professional submission delay
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div id="contact-form-success" className="p-8 sm:p-12 bg-[#FFFFFF] border border-[#3B4237] text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#EAEFE6] text-[#3B4237] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="max-w-md mx-auto space-y-3">
          <h3 className="font-editorial text-3xl text-[#1C1C1A]">Enquiry Received</h3>
          <p className="text-sm text-[#5C574F] leading-relaxed">
            {onSuccessMessage}
          </p>
          <div className="pt-4 border-t border-[#EAE4D6] text-xs text-[#8C867A]">
            Direct contact: <strong>contact@ivyconstructions.com.au</strong> or call <strong>03 9510 8717</strong>.
          </div>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: '',
              company: '',
              email: '',
              phone: '',
              projectType: 'Heritage Restoration & Conservation',
              projectLocation: '',
              estimatedScope: 'Under $500k',
              message: ''
            });
          }}
          className="px-6 py-2.5 bg-[#1C1C1A] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#3B4237] transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form id="project-enquiry-form" onSubmit={handleSubmit} className="p-8 sm:p-10 bg-[#FFFFFF] border border-[#E0D8C8] space-y-6">
      <div className="border-b border-[#EAE4D6] pb-4">
        <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#5C6353] block mb-1">
          Project Consultation Form
        </span>
        <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1C1A]">
          Direct Tender & Scope Enquiry
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="input-name" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Full Name <span className="text-[#9E3E3E]">*</span>
          </label>
          <input
            id="input-name"
            type="text"
            name="name"
            required
            placeholder="e.g. Eleanor Vance"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          />
        </div>

        {/* Company / Organization */}
        <div>
          <label htmlFor="input-company" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Organisation / Practice
          </label>
          <input
            id="input-company"
            type="text"
            name="company"
            placeholder="e.g. Heritage Architecture Group"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="input-email" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Email Address <span className="text-[#9E3E3E]">*</span>
          </label>
          <input
            id="input-email"
            type="email"
            name="email"
            required
            placeholder="e.g. e.vance@studio.com.au"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="input-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Phone Number <span className="text-[#9E3E3E]">*</span>
          </label>
          <input
            id="input-phone"
            type="tel"
            name="phone"
            required
            placeholder="e.g. 0400 000 000"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          />
        </div>

        {/* Project Type */}
        <div>
          <label htmlFor="select-project-type" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Project Classification
          </label>
          <select
            id="select-project-type"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          >
            <option value="Heritage Restoration & Conservation">Heritage Restoration & Conservation</option>
            <option value="Refurbishment & Remediation">Refurbishment & Remediation (Live Site)</option>
            <option value="Commercial Construction">Commercial Construction & New Build</option>
            <option value="Head Contractor / ECI">Head Contractor / Early Contractor Involvement</option>
            <option value="Display Suites & High-End Interiors">Display Suites & High-End Interiors</option>
          </select>
        </div>

        {/* Project Location */}
        <div>
          <label htmlFor="input-location" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
            Project Location / Suburb
          </label>
          <input
            id="input-location"
            type="text"
            name="projectLocation"
            placeholder="e.g. Melbourne CBD, Parkville, Fitzroy"
            value={formData.projectLocation}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Estimated Scope */}
      <div>
        <label htmlFor="select-scope" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
          Estimated Construction Value / Scope
        </label>
        <select
          id="select-scope"
          name="estimatedScope"
          value={formData.estimatedScope}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
        >
          <option value="Under $500k">Under $500k</option>
          <option value="$500k – $1.5M">$500k – $1.5M</option>
          <option value="$1.5M – $5M">$1.5M – $5M</option>
          <option value="$5M – $10M (Full Capacity)">$5M – $10M (Commercial Capacity)</option>
          <option value="Early Feasibility / ECI Advice">Early Feasibility / ECI Advice</option>
        </select>
      </div>

      {/* Message / Scope Notes */}
      <div>
        <label htmlFor="textarea-message" className="block text-xs font-semibold uppercase tracking-wider text-[#4A4742] mb-1.5">
          Project Brief & Scope Details <span className="text-[#9E3E3E]">*</span>
        </label>
        <textarea
          id="textarea-message"
          name="message"
          required
          rows={4}
          placeholder="Please outline the nature of the works, site conditions, anticipated timeline, and whether architectural documentation is available..."
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#D9D2C3] text-sm text-[#1C1C1A] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1C1C1A] focus:bg-white transition-colors"
        />
      </div>

      <button
        id="submit-enquiry-btn"
        type="submit"
        disabled={submitting}
        className="w-full py-4 bg-[#1C1C1A] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#343B30] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        <span>{submitting ? 'Transmitting Scope...' : 'Submit Project Brief'}</span>
        <Send className="w-3.5 h-3.5" />
      </button>

      <p className="text-[11px] text-[#8C867A] text-center">
        Ivy Constructions operates under strict privacy and commercial confidentiality. 
        Your details will only be used to respond to this construction enquiry.
      </p>
    </form>
  );
};
