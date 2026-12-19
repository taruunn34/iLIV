import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Sparkles,
  Briefcase,
  Send,
  CheckCircle2,
  UserCheck,
  X,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";

// Google Apps Script API URL
const API_URL =
  "https://script.google.com/macros/s/AKfycbwHjf9Jw5Iq8KSac4nxBSDRdNoYNHeaHwPPDKtLzyqF0hhUQpxTfCAwyGQb6N9gGfuR/exec";

// Initial Creator Data
const initialCreatorData = {
  name: "",
  email: "",
  contactNumber: "",
  currency: "INR (₹)",
  minCharges: "",
  socials: [
    {
      platform: "Instagram",
      link: "",
    },
  ],
  niche: "",
};

// Initial Brand Data
const initialBrandData = {
  company: "",
  email: "",
  currency: "INR (₹)",
  budgetAmount: "",
  message: "",
  selectedCreator: "",
};

const GetInTouch = ({ bookedCreator = null, onClearBookedCreator }) => {
  const location = useLocation();
  const routedCreator = location.state?.bookedCreator || null;

  // ==============================
  // CREATOR STATES
  // ==============================
  const [creatorData, setCreatorData] = useState(initialCreatorData);
  const [creatorLoading, setCreatorLoading] = useState(false);
  const [creatorSubmitted, setCreatorSubmitted] = useState(false);
  const [creatorError, setCreatorError] = useState("");

  // ==============================
  // BRAND STATES
  // ==============================
  const [brandData, setBrandData] = useState(initialBrandData);
  const [brandLoading, setBrandLoading] = useState(false);
  const [brandSubmitted, setBrandSubmitted] = useState(false);
  const [brandError, setBrandError] = useState("");

  // ==============================
  // SELECTED CREATOR (Prop OR Route State)
  // ==============================
  useEffect(() => {
    const activeCreator = bookedCreator || routedCreator;
    if (activeCreator?.name) {
      setBrandData((prev) => ({
        ...prev,
        selectedCreator: activeCreator.name,
      }));
    }
  }, [bookedCreator, routedCreator]);

  // ==============================
  // ADD SOCIAL MEDIA ROW
  // ==============================
  const addSocialRow = () => {
    setCreatorData((prev) => ({
      ...prev,
      socials: [
        ...prev.socials,
        {
          platform: "Instagram",
          link: "",
        },
      ],
    }));
  };

  // ==============================
  // REMOVE SOCIAL MEDIA ROW
  // ==============================
  const removeSocialRow = (index) => {
    setCreatorData((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== index),
    }));
  };

  // ==============================
  // UPDATE SOCIAL MEDIA DATA
  // ==============================
  const handleSocialChange = (index, field, value) => {
    setCreatorData((prev) => ({
      ...prev,
      socials: prev.socials.map((social, i) =>
        i === index ? { ...social, [field]: value } : social,
      ),
    }));
  };

  // ==============================
  // REMOVE SELECTED CREATOR
  // ==============================
  const clearSelectedCreator = () => {
    setBrandData((prev) => ({
      ...prev,
      selectedCreator: "",
    }));

    if (onClearBookedCreator) {
      onClearBookedCreator();
    }
  };

  // ==============================
  // COMMON API FUNCTION
  // ==============================
  const submitToGoogleSheets = async (formData) => {
    if (!API_URL) {
      throw new Error("Google Script API URL is missing.");
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Server request failed.");
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Unable to save form data.");
    }

    return result;
  };

  // ==============================
  // CREATOR FORM SUBMISSION
  // ==============================
  const handleCreatorSubmit = async (e) => {
    e.preventDefault();

    if (creatorLoading) return;

    setCreatorLoading(true);
    setCreatorError("");
    setCreatorSubmitted(false);

    try {
      if (!creatorData.name.trim()) {
        throw new Error("Please enter your full name.");
      }

      if (!creatorData.email.trim()) {
        throw new Error("Please enter your email.");
      }

      if (
        creatorData.minCharges === "" ||
        !Number.isSafeInteger(Number(creatorData.minCharges)) ||
        Number(creatorData.minCharges) < 0
      ) {
        throw new Error("Please enter valid minimum charges (0 or more).");
      }

      if (!creatorData.niche.trim()) {
        throw new Error("Please describe your niche.");
      }

      for (const social of creatorData.socials) {
        if (!social.link.trim()) {
          throw new Error("Please enter all social media links.");
        }

        const url = new URL(social.link);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error("Please enter a valid social media URL.");
        }
      }

      const formData = {
        type: "creator",
        ...creatorData,
        contactNumber: creatorData.contactNumber.trim(),
        minCharges: String(Number(creatorData.minCharges)),
      };

      const result = await submitToGoogleSheets(formData);
      console.log("Creator response:", result);

      setCreatorSubmitted(true);
      setCreatorData(initialCreatorData);
    } catch (error) {
      console.error("Creator Error:", error);
      setCreatorError(
        error instanceof TypeError
          ? "Submission could not be confirmed. Please check your details or connection."
          : error.message || "Unable to submit creator details.",
      );
    } finally {
      setCreatorLoading(false);
    }
  };

  // ==============================
  // BRAND FORM SUBMISSION
  // ==============================
  const handleBrandSubmit = async (e) => {
    e.preventDefault();

    if (brandLoading) return;

    setBrandLoading(true);
    setBrandError("");
    setBrandSubmitted(false);

    try {
      if (!brandData.company.trim()) {
        throw new Error("Please enter your company name.");
      }

      if (!brandData.email.trim()) {
        throw new Error("Please enter your work email.");
      }

      if (
        !Number.isSafeInteger(Number(brandData.budgetAmount)) ||
        Number(brandData.budgetAmount) <= 0
      ) {
        throw new Error("Please enter a valid campaign budget.");
      }

      if (!brandData.message.trim()) {
        throw new Error("Please describe your campaign requirements.");
      }

      const formData = {
        type: "brand",
        ...brandData,
      };

      const result = await submitToGoogleSheets(formData);
      console.log("Brand response:", result);

      setBrandSubmitted(true);
      setBrandData(initialBrandData);

      if (onClearBookedCreator) {
        onClearBookedCreator();
      }
    } catch (error) {
      console.error("Brand Error:", error);
      setBrandError(
        error instanceof TypeError
          ? "Submission could not be confirmed. Please check your connection."
          : error.message || "Unable to submit brand details.",
      );
    } finally {
      setBrandLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen bg-white flex flex-col justify-center py-12 px-4 sm:px-8 lg:px-14"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight">
            Get in Touch
          </h2>

          <p className="text-sm sm:text-base text-neutral-500 mt-3">
            Whether you&apos;re a creator looking to monetize your content or a
            brand scaling campaigns, drop us a message below.
          </p>
        </div>

        {/* Two Forms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ============================== */}
          {/* FORM 1: FOR CREATORS */}
          {/* ============================== */}
          <div className="bg-[#f5f5f5] rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between border border-neutral-200/60">
            <div>
              <div className="inline-flex items-center gap-2 bg-white text-neutral-900 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-2xs mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#ff4d79]" />
                <span>For Creators</span>
              </div>

              <h3 className="text-2xl font-bold text-neutral-900">
                Join &amp; Collaborate with Top Brands
              </h3>

              <p className="text-sm text-neutral-500 mt-1.5">
                Share your profile details and start getting paid brand deals.
              </p>

              <form onSubmit={handleCreatorSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Creator Name */}
                  <div>
                    <label
                      htmlFor="creator-name"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="creator-name"
                      type="text"
                      required
                      maxLength={100}
                      disabled={creatorLoading}
                      value={creatorData.name}
                      onChange={(e) =>
                        setCreatorData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="e.g. Aarav Sharma"
                      className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition"
                    />
                  </div>

                  {/* Creator Email */}
                  <div>
                    <label
                      htmlFor="creator-email"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="creator-email"
                      type="email"
                      required
                      maxLength={254}
                      disabled={creatorLoading}
                      value={creatorData.email}
                      onChange={(e) =>
                        setCreatorData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="you@example.com"
                      className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition"
                    />
                  </div>
                </div>

                {/* Contact Number (Optional) & Min Charges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Contact Number */}
                  <div>
                    <label
                      htmlFor="creator-contact"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Contact Number{" "}
                      <span className="text-neutral-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="creator-contact"
                      type="tel"
                      maxLength={20}
                      disabled={creatorLoading}
                      value={creatorData.contactNumber}
                      onChange={(e) =>
                        setCreatorData((prev) => ({
                          ...prev,
                          contactNumber: e.target.value,
                        }))
                      }
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition"
                    />
                  </div>

                  {/* Min Charges */}
                  <div>
                    <label
                      htmlFor="creator-min-charges"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Min Charges{" "}
                      <span className="text-neutral-400 font-normal">
                        (0 for Free/Barter)
                      </span>
                    </label>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Creator currency"
                        disabled={creatorLoading}
                        value={creatorData.currency}
                        onChange={(e) =>
                          setCreatorData((prev) => ({
                            ...prev,
                            currency: e.target.value,
                          }))
                        }
                        className="w-24 shrink-0 bg-white border border-neutral-200 rounded-xl px-2.5 py-2.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition cursor-pointer"
                      >
                        <option value="INR (₹)">INR (₹)</option>
                        <option value="USD ($)">USD ($)</option>
                        <option value="EUR (€)">EUR (€)</option>
                        <option value="GBP (£)">GBP (£)</option>
                        <option value="AED (د.إ)">AED</option>
                        <option value="CAD ($)">CAD ($)</option>
                        <option value="AUD ($)">AUD ($)</option>
                      </select>

                      <input
                        id="creator-min-charges"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={12}
                        disabled={creatorLoading}
                        value={creatorData.minCharges}
                        onChange={(e) => {
                          const onlyNumbers = e.target.value.replace(
                            /[^0-9]/g,
                            "",
                          );
                          setCreatorData((prev) => ({
                            ...prev,
                            minCharges: onlyNumbers,
                          }));
                        }}
                        placeholder="e.g. 0 or 5000"
                        className="flex-1 min-w-0 bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Social Media Profiles */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-neutral-700">
                      Social Media Profiles &amp; Links
                    </label>

                    <button
                      type="button"
                      disabled={creatorLoading}
                      onClick={addSocialRow}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff4d79] hover:opacity-80 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add More</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {creatorData.socials.map((social, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <select
                          aria-label={`Social platform ${index + 1}`}
                          disabled={creatorLoading}
                          value={social.platform}
                          onChange={(e) =>
                            handleSocialChange(index, "platform", e.target.value)
                          }
                          className="w-36 shrink-0 bg-white border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition cursor-pointer"
                        >
                          <option value="Instagram">Instagram</option>
                          <option value="YouTube">YouTube</option>
                          <option value="TikTok">TikTok</option>
                          <option value="X / Twitter">X / Twitter</option>
                          <option value="LinkedIn">LinkedIn</option>
                          <option value="UGC Portfolio">UGC Portfolio</option>
                        </select>

                        <input
                          aria-label={`Social profile URL ${index + 1}`}
                          type="url"
                          required
                          maxLength={1000}
                          disabled={creatorLoading}
                          value={social.link}
                          onChange={(e) =>
                            handleSocialChange(index, "link", e.target.value)
                          }
                          placeholder="https://instagram.com/yourhandle"
                          className="flex-1 min-w-0 bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition"
                        />

                        {creatorData.socials.length > 1 && (
                          <button
                            type="button"
                            disabled={creatorLoading}
                            onClick={() => removeSocialRow(index)}
                            title="Remove social link"
                            aria-label="Remove social link"
                            className="p-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-400 hover:text-red-500 hover:border-red-200 transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Creator Niche */}
                <div>
                  <label
                    htmlFor="creator-niche"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Your Niche &amp; About You
                  </label>
                  <textarea
                    id="creator-niche"
                    rows="3"
                    required
                    maxLength={3000}
                    disabled={creatorLoading}
                    value={creatorData.niche}
                    onChange={(e) =>
                      setCreatorData((prev) => ({
                        ...prev,
                        niche: e.target.value,
                      }))
                    }
                    placeholder="Tell us about your content style, audience, or questions..."
                    className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition resize-none"
                  />
                </div>

                {/* Creator Success Message */}
                {creatorSubmitted && (
                  <div
                    role="status"
                    className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Request submitted! Our team will reach out to you soon.
                    </span>
                  </div>
                )}

                {/* Creator Error Message */}
                {creatorError && (
                  <p role="alert" className="text-xs text-red-600 font-medium">
                    {creatorError}
                  </p>
                )}

                {/* Creator Submit Button */}
                <button
                  type="submit"
                  disabled={creatorLoading}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 disabled:opacity-70 text-white text-sm font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {creatorLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit as Creator</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ============================== */}
          {/* FORM 2: FOR BRANDS */}
          {/* ============================== */}
          <div
            id="brand-form"
            className={`bg-[#2c2c2c] rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white transition-all duration-500 ${
              brandData.selectedCreator ? "ring-2 ring-[#ff4d79] shadow-xl" : ""
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
                <Briefcase className="w-3.5 h-3.5 text-[#ff4d79]" />
                <span>For Brands</span>
              </div>

              <h3 className="text-2xl font-bold text-white">
                {brandData.selectedCreator
                  ? `Book ${brandData.selectedCreator}`
                  : "Launch Your Next Creator Campaign"}
              </h3>

              <p className="text-sm text-neutral-300 mt-1.5">
                {brandData.selectedCreator
                  ? "Complete your brand details below to finalize your booking request."
                  : "Need custom creator sourcing or enterprise campaign support? Talk to our team."}
              </p>

              <form onSubmit={handleBrandSubmit} className="mt-6 space-y-4">
                {/* Selected Creator */}
                {brandData.selectedCreator && (
                  <div className="bg-pink-500/15 border border-[#ff4d79]/40 rounded-xl p-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <UserCheck className="w-4 h-4 text-[#ff4d79] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-pink-300 font-semibold">
                          Selected Creator
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">
                          {brandData.selectedCreator}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={brandLoading}
                      onClick={clearSelectedCreator}
                      title="Remove selected creator"
                      aria-label="Remove selected creator"
                      className="text-neutral-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="brand-company"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Brand / Company Name
                    </label>
                    <input
                      id="brand-company"
                      type="text"
                      required
                      maxLength={150}
                      disabled={brandLoading}
                      value={brandData.company}
                      onChange={(e) =>
                        setBrandData((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      placeholder="e.g. Acme Studio"
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-white transition"
                    />
                  </div>

                  {/* Brand Email */}
                  <div>
                    <label
                      htmlFor="brand-email"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="brand-email"
                      type="email"
                      required
                      maxLength={254}
                      disabled={brandLoading}
                      value={brandData.email}
                      onChange={(e) =>
                        setBrandData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="name@company.com"
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>

                {/* Campaign Budget */}
                <div>
                  <label
                    htmlFor="brand-budget"
                    className="block text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    Estimated Campaign Budget (Enter Amount)
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Campaign currency"
                      disabled={brandLoading}
                      value={brandData.currency}
                      onChange={(e) =>
                        setBrandData((prev) => ({
                          ...prev,
                          currency: e.target.value,
                        }))
                      }
                      className="w-28 shrink-0 bg-[#383838] border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white transition cursor-pointer"
                    >
                      <option value="INR (₹)">INR (₹)</option>
                      <option value="USD ($)">USD ($)</option>
                      <option value="EUR (€)">EUR (€)</option>
                      <option value="GBP (£)">GBP (£)</option>
                      <option value="AED (د.إ)">AED</option>
                      <option value="CAD ($)">CAD ($)</option>
                      <option value="AUD ($)">AUD ($)</option>
                    </select>

                    <input
                      id="brand-budget"
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={15}
                      disabled={brandLoading}
                      value={brandData.budgetAmount}
                      onChange={(e) => {
                        const onlyNumbers = e.target.value.replace(
                          /[^0-9]/g,
                          "",
                        );
                        setBrandData((prev) => ({
                          ...prev,
                          budgetAmount: onlyNumbers,
                        }));
                      }}
                      placeholder="Enter amount (numbers only, e.g. 50000)"
                      className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>

                {/* Campaign Requirements */}
                <div>
                  <label
                    htmlFor="brand-message"
                    className="block text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    Campaign Goals &amp; Requirements
                  </label>
                  <textarea
                    id="brand-message"
                    rows="3"
                    required
                    maxLength={3000}
                    disabled={brandLoading}
                    value={brandData.message}
                    onChange={(e) =>
                      setBrandData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Describe your product, target audience, and timeline..."
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-white transition resize-none"
                  />
                </div>

                {/* Brand Success Message */}
                {brandSubmitted && (
                  <div
                    role="status"
                    className="bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Request submitted! Our team will reach out to you soon.
                    </span>
                  </div>
                )}

                {/* Brand Error Message */}
                {brandError && (
                  <p role="alert" className="text-xs text-red-400 font-medium">
                    {brandError}
                  </p>
                )}

                {/* Brand Submit Button */}
                <button
                  type="submit"
                  disabled={brandLoading}
                  className="w-full bg-gradient-to-r from-[#ff4d79] to-[#f43f5e] hover:opacity-95 disabled:opacity-70 text-white text-sm font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {brandLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {brandData.selectedCreator
                          ? "Submit Booking Request"
                          : "Submit as Brand"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
