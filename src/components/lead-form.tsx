"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/data";
import { toast } from "sonner";
import { Send } from "lucide-react";

const vehicleTypes = [
  "Truck",
  "Bus",
  "Tempo",
  "Auto",
  "Tanker",
  "Trailer",
  "Other",
];

export function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    vehicleType: "",
    service: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!formData.mobile.trim() || formData.mobile.length < 10) {
      toast.error("Please enter a valid mobile number.");
      return;
    }
    if (!formData.vehicleType) {
      toast.error("Please select a vehicle type.");
      return;
    }
    if (!formData.service) {
      toast.error("Please select a service.");
      return;
    }

    setSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      toast.success("Thank you! We will contact you shortly.");
      window.dispatchEvent(
        new CustomEvent("leadSubmitted", { detail: formData })
      );
      setFormData({ name: "", mobile: "", vehicleType: "", service: "" });
      setSubmitting(false);
    }, 600);
  };

  const inputClasses =
    "w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669] transition-all";

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border-0 overflow-hidden p-4 sm:p-6 lg:p-8">
      <h3 className="font-[family-name:var(--font-poppins-family)] text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-1">
        Get Free Consultation
      </h3>
      <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6">
        Fill in your details and we&apos;ll get back to you shortly.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            className={inputClasses}
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">
            Mobile Number
          </label>
          <input
            type="tel"
            placeholder="Enter 10-digit mobile number"
            maxLength={10}
            value={formData.mobile}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                mobile: e.target.value.replace(/\D/g, ""),
              }))
            }
            className={inputClasses}
          />
        </div>

        {/* Vehicle Type */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">
            Vehicle Type
          </label>
          <select
            value={formData.vehicleType}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                vehicleType: e.target.value,
              }))
            }
            className={`${inputClasses} text-gray-500 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239ca3af%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Select vehicle type
            </option>
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Service Required */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">
            Service Required
          </label>
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                service: e.target.value,
              }))
            }
            className={`${inputClasses} text-gray-500 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239ca3af%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.shortTitle}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold rounded-full text-base sm:text-lg py-4 sm:py-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2 sm:mt-4"
        >
          {submitting ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Submitting...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Submit Enquiry
              <Send className="h-5 w-5" />
            </span>
          )}
        </button>
      </form>
    </div>
  );
}