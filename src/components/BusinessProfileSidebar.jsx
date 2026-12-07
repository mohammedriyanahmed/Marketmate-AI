import { motion } from 'framer-motion';
import {
  Building2,
  Tag,
  Package,
  MapPin,
  IndianRupee,
  Sparkles,
  Loader2,
  AlertCircle,
  LogOut,
  Cpu,
} from 'lucide-react';
import { BUSINESS_CATEGORIES } from '../data/fallbackData';
import ShopTaxHelper from './ShopTaxHelper';

export default function BusinessProfileSidebar({
  formData,
  onChange,
  onLoadDemo,
  onSubmit,
  isGenerating,
  validationError,
  sessionEmail,
  engineMode,
  onEngineModeChange,
  onLogout,
  expectedRevenue,
  onOpenBillBuilder,
  onNotify,
}) {
  const handleFieldChange = (field) => (e) => {
    onChange({ ...formData, [field]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <motion.aside
      id="business-profile-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:w-[295px] lg:shrink-0 lg:overflow-y-auto lg:rounded-2xl xl:w-[305px]"
    >
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white/75 shadow-sm backdrop-blur-md">
        {/* Card Header - Soft Lavender Surface */}
        <div className="border-b border-[#E2E8F0] bg-[#F3E8FF]/80 px-5 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold tracking-tight text-[#121316]">
              Business Profile
            </h2>
            <span className="rounded-full border border-[#E2E8F0] bg-[#FEFCE8] px-2.5 py-0.5 text-[11px] font-semibold text-[#121316]">
              1-Click AI Setup
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Enter your shop details to generate personas, offers, copy & ROI projections.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleFormSubmit} className="space-y-4 p-5">
          {/* Business Name */}
          <div>
            <label
              htmlFor="businessName"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
            >
              <Building2 className="h-3.5 w-3.5 text-slate-700" />
              Business Name
            </label>
            <input
              id="businessName"
              type="text"
              value={formData.businessName}
              onChange={handleFieldChange('businessName')}
              placeholder="e.g., Brew & Crumb"
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 px-3.5 py-2.5 text-sm text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
            />
          </div>

          {/* Category / Niche */}
          <div>
            <label
              htmlFor="category"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
            >
              <Tag className="h-3.5 w-3.5 text-slate-700" />
              Category / Niche
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={handleFieldChange('category')}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 px-3.5 py-2.5 text-sm text-[#121316] transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
            >
              {BUSINESS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Hero Product / Service */}
          <div>
            <label
              htmlFor="heroProduct"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
            >
              <Package className="h-3.5 w-3.5 text-slate-700" />
              Hero Product / Service
            </label>
            <textarea
              id="heroProduct"
              rows={2}
              value={formData.heroProduct}
              onChange={handleFieldChange('heroProduct')}
              placeholder="e.g., Artisanal Cold Brew & High-Protein Brownies"
              className="w-full resize-none rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 px-3.5 py-2.5 text-sm text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
            />
          </div>

          {/* Target Location / City */}
          <div>
            <label
              htmlFor="location"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
            >
              <MapPin className="h-3.5 w-3.5 text-slate-700" />
              Target Location / City
            </label>
            <input
              id="location"
              type="text"
              value={formData.location}
              onChange={handleFieldChange('location')}
              placeholder="e.g., Bidar, Karnataka"
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 px-3.5 py-2.5 text-sm text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
            />
          </div>

          {/* Monthly Marketing Budget */}
          <div>
            <label
              htmlFor="budget"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
            >
              <IndianRupee className="h-3.5 w-3.5 text-slate-700" />
              Monthly Marketing Budget (₹)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                ₹
              </span>
              <input
                id="budget"
                type="number"
                min="500"
                step="100"
                value={formData.budget}
                onChange={handleFieldChange('budget')}
                placeholder="5000"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 py-2.5 pl-8 pr-3.5 text-sm font-semibold text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
              />
            </div>
          </div>

          {/* AI Engine Selection Option */}
          {onEngineModeChange && (
            <div>
              <label
                htmlFor="engineModeSelect"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
              >
                <Cpu className="h-3.5 w-3.5 text-slate-700" />
                AI Engine Option
              </label>
              <select
                id="engineModeSelect"
                value={engineMode || 'auto'}
                onChange={(e) => onEngineModeChange(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/85 px-3.5 py-2.5 text-xs font-semibold text-[#121316] transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
              >
                <option value="auto">Auto (Gemini 2.5 Flash + Fallback)</option>
                <option value="demo">Demo Snapshot Mode (Instant Offline)</option>
              </select>
            </div>
          )}

          {/* Inline Validation Warning */}
          {validationError && (
            <div className="flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFF1F2] px-3 py-2 text-xs text-[#121316]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <motion.button
              type="button"
              onClick={onLoadDemo}
              disabled={isGenerating}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#FEFCE8]/90 px-4 py-2.5 text-sm font-semibold text-[#121316] shadow-sm transition-colors hover:bg-[#F3E8FF]/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>⚡ Load Demo Café</span>
            </motion.button>

            <motion.button
              type="submit"
              disabled={isGenerating}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9D5FF]/60 bg-[#121316] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#121316]/15 transition-all hover:border-[#A7F3D0]/70 hover:bg-[#1b1d22] focus:outline-none focus:ring-2 focus:ring-[#121316] focus:ring-offset-2 focus:ring-offset-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#F3E8FF]" />
                  <span>Generating Strategy...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[#F3E8FF]" />
                  <span>Generate Marketing Plan</span>
                </>
              )}
            </motion.button>
          </div>
        </form>

        {/* Tax & GST Filing Helper inside Shop Section */}
        <ShopTaxHelper
          category={formData.category}
          budget={formData.budget}
          expectedRevenue={expectedRevenue}
          onOpenBillBuilder={onOpenBillBuilder}
          onNotify={onNotify}
        />

        {/* Session Footer (Separated from Header) */}
        {onLogout && (
          <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#FAF9F6]/70 px-5 py-3 text-xs">
            <span className="truncate text-slate-600" title={sessionEmail}>
              {sessionEmail || 'demo@marketmate.ai'}
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
