import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  Palette,
  Type,
  Sparkles,
  Receipt,
  Plus,
  Trash2,
  Copy,
  Check,
  Printer,
  RefreshCw,
} from 'lucide-react';

const TEXT_STYLES = [
  {
    id: 'editorial',
    label: 'Modern Editorial',
    fontSample: 'Plus Jakarta Sans',
    className: 'font-sans',
    previewText: 'Clean, modern SaaS clarity',
  },
  {
    id: 'serif',
    label: 'Boutique Serif',
    fontSample: 'Playfair Display',
    className: 'font-serifDisplay',
    previewText: 'Warm artisan bakery charm',
  },
  {
    id: 'bold',
    label: 'Bold Startup',
    fontSample: 'Space Grotesk',
    className: 'font-boldDisplay',
    previewText: 'Punchy, energetic headlines',
  },
  {
    id: 'mono',
    label: 'Tech Receipt Mono',
    fontSample: 'JetBrains Mono',
    className: 'font-monoTech',
    previewText: 'Crisp receipt & data feel',
  },
];

const VISUAL_STYLES = [
  {
    id: 'pastel-glass',
    label: 'Pastel Glass',
    desc: 'Frosted blur with soft pastel surfaces',
    previewClass: 'bg-[#F3E8FF]/80 backdrop-blur-md border border-[#E2E8F0]',
  },
  {
    id: 'minimal',
    label: 'Crisp Minimal',
    desc: 'Clean flat cards with sharp 1px borders',
    previewClass: 'sample-preview-card bg-white border border-slate-300 text-slate-900',
  },
  {
    id: 'neon',
    label: 'Ambient Glow',
    desc: 'Luminous sky-blue / emerald edge light',
    previewClass:
      'bg-[#121316] text-white border border-[#7DD3FC]/80 shadow-[0_0_16px_rgba(56,189,248,0.5)]',
  },
  {
    id: 'outline',
    label: 'Editorial Outline',
    desc: 'Bold 2px high-contrast framing',
    previewClass: 'bg-[#FEFCE8] border-2 border-[#121316]',
  },
];

const BILL_TEMPLATES = [
  { id: 'classic', label: 'Boutique Classic' },
  { id: 'gst', label: 'GST Tax Invoice' },
  { id: 'pos', label: '80mm Thermal POS' },
  { id: 'premium', label: 'Branded VIP Card' },
];

const BILL_ACCENTS = [
  { id: 'blue', label: 'Sky Blue', header: 'bg-[#0284C7] text-white', badge: 'bg-[#E0F2FE] text-[#0C4A6E]' },
  { id: 'green', label: 'Emerald Green', header: 'bg-[#059669] text-white', badge: 'bg-[#ECFDF5] text-[#064E3B]' },
  { id: 'lavender', label: 'Pastel Lavender', header: 'bg-[#7C3AED] text-white', badge: 'bg-[#F3E8FF] text-[#4C1D95]' },
  { id: 'obsidian', label: 'Obsidian Dark', header: 'bg-[#121316] text-white', badge: 'bg-slate-200 text-[#121316]' },
];

const CURRENCIES = ['₹', '$', '€'];
const TAX_RATES = [0, 5, 12, 18];

export default function StyleAndBillStudio({
  themeMode,
  onThemeModeChange,
  darkAmbientColor,
  onDarkAmbientColorChange,
  textStyle,
  onTextStyleChange,
  visualStyle,
  onVisualStyleChange,
  activeProfile,
  promotionalOffers = [],
  onNotify,
}) {
  // User-to-user Bill Template State
  const [billTemplate, setBillTemplate] = useState('classic');
  const [billAccent, setBillAccent] = useState('blue');
  const [currency, setCurrency] = useState('₹');
  const [taxRate, setTaxRate] = useState(5);
  const [customerName, setCustomerName] = useState('Aarav Kulkarni');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-104');
  const [discountCode, setDiscountCode] = useState(
    promotionalOffers[0]?.promoCode || 'PROBREW20'
  );
  const [discountPct, setDiscountPct] = useState(20);
  const [footerNote, setFooterNote] = useState(
    'Thank you for supporting local! Show this bill on your next visit for priority service.'
  );
  const [items, setItems] = useState([
    { id: 1, name: 'Artisanal Cold Brew (300ml)', qty: 2, price: 180 },
    { id: 2, name: 'High-Protein Fudge Brownie', qty: 2, price: 140 },
  ]);
  const [copiedBill, setCopiedBill] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0),
    0
  );
  const discountAmount = Math.round((subtotal * (Number(discountPct) || 0)) / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round((taxableAmount * (Number(taxRate) || 0)) / 100);
  const grandTotal = taxableAmount + taxAmount;

  const accent =
    BILL_ACCENTS.find((a) => a.id === billAccent) || BILL_ACCENTS[0];

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: 'Special Combo Add-on', qty: 1, price: 120 },
    ]);
  };

  const handleUpdateItem = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRandomInvoice = () => {
    const num = Math.floor(100 + Math.random() * 899);
    setInvoiceNumber(`INV-2026-${num}`);
  };

  const handleCopyBillText = async () => {
    const lines = [
      `*${activeProfile?.businessName || 'Brew & Crumb'}* — Bill (${invoiceNumber})`,
      `Customer: ${customerName || 'Walk-in Guest'}`,
      `--------------------------------`,
      ...items.map(
        (it) =>
          `${it.name} x${it.qty} = ${currency}${(
            (Number(it.qty) || 0) * (Number(it.price) || 0)
          ).toLocaleString('en-IN')}`
      ),
      `--------------------------------`,
      `Subtotal: ${currency}${subtotal.toLocaleString('en-IN')}`,
      discountPct > 0
        ? `Promo (${discountCode || 'DISCOUNT'} -${discountPct}%): -${currency}${discountAmount.toLocaleString('en-IN')}`
        : '',
      taxRate > 0 ? `Tax/GST (${taxRate}%): +${currency}${taxAmount.toLocaleString('en-IN')}` : '',
      `*Total Paid: ${currency}${grandTotal.toLocaleString('en-IN')}*`,
      '',
      footerNote,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = lines;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedBill(true);
    onNotify?.({
      type: 'task',
      title: `Bill ${invoiceNumber} Copied`,
      message: `Formatted ${billTemplate.toUpperCase()} bill for ${customerName} copied to clipboard.`,
      metricHighlight: `Total: ${currency}${grandTotal.toLocaleString('en-IN')}`,
    });
    setTimeout(() => setCopiedBill(false), 2000);
  };

  return (
    <div id="visual-styles-bill-studio" className="space-y-8">
      {/* SECTION 1: Dark / Light Mode + Dark Ambient Blue/Green + Text & Visual Styles */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-[#E2E8F0] bg-white/80 p-5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#121316]"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BAE6FD]/60 bg-[#121316] text-[#BAE6FD]">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#121316] dark:text-white">
                Theme, Text Styles & Visual Styles
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Switch Light/Dark Mode (with ambient blue or green light) and customize typography & card aesthetics
              </p>
            </div>
          </div>
        </div>

        {/* Row 1: Light / Dark Mode & Dark Ambient Glow Selector */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Light vs Dark Mode Switch */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF9F6] p-4 dark:border-white/15 dark:bg-[#0B0C0F]">
            <p className="mb-2.5 text-xs font-bold text-[#121316] dark:text-white">
              1. Display Mode (Light / Dark)
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onThemeModeChange('light')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                  themeMode === 'light'
                    ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_18px_rgba(125,211,252,0.65)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316] dark:border-white/15 dark:bg-white/10 dark:text-slate-200'
                }`}
              >
                <Sun className="h-4 w-4 text-amber-400" />
                <span>Light Mode</span>
              </button>

              <button
                type="button"
                onClick={() => onThemeModeChange('dark')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                  themeMode === 'dark'
                    ? darkAmbientColor === 'green'
                      ? 'border-[#34D399] bg-[#121316] text-white shadow-[0_0_20px_rgba(52,211,153,0.7)]'
                      : 'border-[#38BDF8] bg-[#121316] text-white shadow-[0_0_20px_rgba(56,189,248,0.7)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316]'
                }`}
              >
                <Moon className="h-4 w-4 text-[#BAE6FD]" />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          {/* Dark Mode Ambient Light Color */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF9F6] p-4 dark:border-white/15 dark:bg-[#0B0C0F]">
            <p className="mb-2.5 text-xs font-bold text-[#121316] dark:text-white">
              2. Dark Mode Ambient Light Color
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onDarkAmbientColorChange('blue');
                  onThemeModeChange('dark');
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                  darkAmbientColor === 'blue'
                    ? 'border-[#38BDF8] bg-[#121316] text-white shadow-[0_0_18px_rgba(56,189,248,0.7)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316] dark:border-white/15 dark:bg-white/10 dark:text-slate-200'
                }`}
              >
                <span className="h-3 w-3 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                <span>Ambient Blue</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onDarkAmbientColorChange('green');
                  onThemeModeChange('dark');
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                  darkAmbientColor === 'green'
                    ? 'border-[#34D399] bg-[#121316] text-white shadow-[0_0_18px_rgba(52,211,153,0.7)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316] dark:border-white/15 dark:bg-white/10 dark:text-slate-200'
                }`}
              >
                <span className="h-3 w-3 rounded-full bg-[#34D399] shadow-[0_0_10px_#34D399]" />
                <span>Ambient Green</span>
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Different Text Styles */}
        <div className="mt-5">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#121316] dark:text-white">
            <Type className="h-3.5 w-3.5" />
            3. Text Styles (Click to Apply Across Dashboard)
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {TEXT_STYLES.map((ts) => {
              const isSelected = textStyle === ts.id;
              return (
                <motion.button
                  key={ts.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onTextStyleChange(ts.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${ts.className} ${
                    isSelected
                      ? 'border-[#7DD3FC] bg-[#121316] text-white shadow-[0_0_20px_rgba(125,211,252,0.6)]'
                      : 'border-[#E2E8F0] bg-[#F3E8FF]/65 text-[#121316] hover:border-[#7DD3FC]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold">Aa</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? 'bg-white/15 text-[#BAE6FD]'
                          : 'bg-white/80 text-slate-700'
                      }`}
                    >
                      {ts.fontSample}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold">{ts.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {ts.previewText}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Different Visual Styles */}
        <div className="mt-5">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#121316] dark:text-white">
            <Sparkles className="h-3.5 w-3.5" />
            4. Visual Card Styles
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {VISUAL_STYLES.map((vs) => {
              const isSelected = visualStyle === vs.id;
              return (
                <motion.button
                  key={vs.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onVisualStyleChange(vs.id)}
                  className={`rounded-2xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#7DD3FC] bg-[#121316] text-white shadow-[0_0_20px_rgba(125,211,252,0.6)]'
                      : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:border-[#7DD3FC]'
                  }`}
                >
                  <div
                    className={`mb-2.5 flex h-10 items-center justify-between rounded-xl px-3 text-[11px] font-bold ${vs.previewClass}`}
                  >
                    <span>Sample Card</span>
                    <span>99%</span>
                  </div>
                  <p className="text-xs font-bold">{vs.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {vs.desc}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* SECTION 2: User-to-User Customizable Bill / Invoice Template Studio */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/65 p-5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#121316]"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BAE6FD]/60 bg-[#121316] text-[#A7F3D0]">
              <Receipt className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#121316] dark:text-white">
                Custom Bill & Invoice Template Builder
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Customize per-customer bills with 4 layout varieties, accent colors, tax, promo discounts & live items
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-white/85 px-3 py-1 text-[11px] font-bold text-[#121316]">
            Differs User-to-User
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Bill Variety Options & Line Items */}
          <div className="space-y-4 lg:col-span-6">
            {/* Template Layout Variety */}
            <div>
              <p className="mb-2 text-xs font-bold text-[#121316] dark:text-white">
                Bill Layout Style
              </p>
              <div className="grid grid-cols-2 gap-2">
                {BILL_TEMPLATES.map((tpl) => {
                  const isSelected = billTemplate === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setBillTemplate(tpl.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_16px_rgba(125,211,252,0.6)]'
                          : 'border-[#E2E8F0] bg-white/85 text-[#121316] hover:border-[#7DD3FC]'
                      }`}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accent Color + Currency + Tax */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                  Bill Accent
                </label>
                <select
                  value={billAccent}
                  onChange={(e) => setBillAccent(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#121316]"
                >
                  {BILL_ACCENTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#121316]"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                  GST / Tax %
                </label>
                <select
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#121316]"
                >
                  {TAX_RATES.map((t) => (
                    <option key={t} value={t}>
                      {t}% GST
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Customer Name, Invoice #, Promo Discount */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bill-customer-name"
                  className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200"
                >
                  Customer Name
                </label>
                <input
                  id="bill-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#121316]"
                />
              </div>

              <div>
                <label
                  htmlFor="bill-invoice-num"
                  className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200"
                >
                  Invoice Number
                </label>
                <div className="flex gap-1.5">
                  <input
                    id="bill-invoice-num"
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 font-mono text-xs text-[#121316]"
                  />
                  <button
                    type="button"
                    onClick={handleRandomInvoice}
                    title="New Invoice #"
                    className="rounded-xl border border-[#E2E8F0] bg-white px-2.5 text-[#121316] hover:bg-[#121316] hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                  Promo Code
                </label>
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 font-mono text-xs font-bold text-[#121316]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                  Discount %
                </label>
                <input
                  type="number"
                  min="0"
                  max="80"
                  value={discountPct}
                  onChange={(e) => setDiscountPct(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#121316]"
                />
              </div>
            </div>

            {/* Line Items Editor */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white/85 p-3.5 dark:border-white/15 dark:bg-[#0B0C0F]">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-[#121316] dark:text-white">
                  Bill Items
                </span>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#121316] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1f232c]"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Item</span>
                </button>
              </div>
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => handleUpdateItem(item.id, 'qty', e.target.value)}
                      className="w-14 rounded-lg border border-[#E2E8F0] px-2 py-1.5 text-center text-xs"
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.price}
                      onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                      className="w-20 rounded-lg border border-[#E2E8F0] px-2 py-1.5 text-right text-xs"
                    />
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#121316] dark:text-slate-200">
                Custom Footer Note
              </label>
              <input
                type="text"
                value={footerNote}
                onChange={(e) => setFooterNote(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#121316]"
              />
            </div>
          </div>

          {/* Right: Live Formatted Bill Preview */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div
              className={`bill-paper-surface overflow-hidden border bg-white text-slate-900 shadow-lg transition-all ${
                billTemplate === 'pos'
                  ? 'mx-auto w-full max-w-[340px] rounded-none border-dashed border-slate-400 font-monoTech'
                  : billTemplate === 'premium'
                  ? 'rounded-3xl border-[#7DD3FC] shadow-[0_0_24px_rgba(125,211,252,0.4)]'
                  : 'rounded-2xl border-slate-200'
              }`}
            >
              {/* Bill Header */}
              <div
                className={`p-5 ${
                  billTemplate === 'pos'
                    ? 'border-b border-dashed border-slate-400 bg-white text-center text-slate-900'
                    : accent.header
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={billTemplate === 'pos' ? 'w-full text-center' : ''}>
                    <p className="text-base font-extrabold">
                      {activeProfile?.businessName || 'Brew & Crumb'}
                    </p>
                    <p className="text-[11px] opacity-85">
                      {activeProfile?.category || 'Café & Bakery'} •{' '}
                      {activeProfile?.location || 'Bidar, Karnataka'}
                    </p>
                  </div>
                  {billTemplate !== 'pos' && (
                    <span className="rounded-lg bg-white/20 px-2.5 py-1 font-mono text-[11px] font-bold">
                      {invoiceNumber}
                    </span>
                  )}
                </div>
                {billTemplate === 'gst' && (
                  <p className="mt-2 font-mono text-[10px] opacity-85">
                    TAX INVOICE • GSTIN: 29ABCDE1234F1Z5
                  </p>
                )}
              </div>

              {/* Customer Meta */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs text-slate-900">
                <span>
                  Billed To: <strong>{customerName || 'Walk-in Guest'}</strong>
                </span>
                <span className="text-[11px] text-slate-500">
                  {billTemplate === 'pos' ? invoiceNumber : 'Date: Today'}
                </span>
              </div>

              {/* Line Items Table */}
              <div className="p-5">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-[10px] uppercase tracking-wider text-slate-500">
                      <th className="pb-2">Item</th>
                      <th className="pb-2 text-center">Qty</th>
                      <th className="pb-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2 font-semibold text-slate-900">{item.name}</td>
                        <td className="py-2 text-center text-slate-600">{item.qty}</td>
                        <td className="py-2 text-right font-bold text-slate-900">
                          {currency}
                          {(
                            (Number(item.qty) || 0) * (Number(item.price) || 0)
                          ).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals */}
                <div className="mt-4 space-y-1.5 border-t border-dashed border-slate-300 pt-3 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>
                      {currency}
                      {subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {discountPct > 0 && (
                    <div className="flex justify-between font-semibold text-emerald-700">
                      <span>
                        Promo ({discountCode || 'DEAL'} -{discountPct}%)
                      </span>
                      <span>
                        -{currency}
                        {discountAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  {taxRate > 0 && (
                    <div className="flex justify-between text-slate-600">
                      <span>GST / Tax ({taxRate}%)</span>
                      <span>
                        +{currency}
                        {taxAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                    <span>Grand Total</span>
                    <span>
                      {currency}
                      {grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Footer Note */}
                <div className={`mt-4 rounded-xl p-3 text-center text-[11px] ${accent.badge}`}>
                  {footerNote}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyBillText}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
                  copiedBill
                    ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_18px_rgba(125,211,252,0.65)]'
                    : 'border-[#E2E8F0] bg-white text-[#121316] hover:bg-[#121316] hover:text-white'
                }`}
              >
                {copiedBill ? (
                  <>
                    <Check className="h-4 w-4 text-[#BAE6FD]" />
                    <span>Copied Bill!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy WhatsApp Bill</span>
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#121316] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1f232c]"
              >
                <Printer className="h-4 w-4 text-[#BAE6FD]" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
