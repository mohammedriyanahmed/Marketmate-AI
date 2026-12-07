import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  ArrowRight,
  KeyRound,
  Copy,
  Check,
  Store,
  Cpu,
  Sparkles,
  Eye,
  EyeOff,
  AlertCircle,
  Sun,
  Moon,
} from 'lucide-react';

export const TEMP_DEMO_CREDENTIALS = {
  email: 'demo@marketmate.ai',
  password: 'Brew@2026',
};

const WORKSPACE_PRESETS = [
  {
    id: 'demo-cafe',
    label: 'Brew & Crumb (Demo Café)',
    description: 'Pre-fills café inputs & sample campaign',
  },
  {
    id: 'blank',
    label: 'Fresh Business Setup',
    description: 'Start with a clean profile form',
  },
];

const ENGINE_MODES = [
  {
    id: 'auto',
    label: 'Auto (Gemini + Fallback)',
    description: 'Uses Gemini 2.5 Flash if key is set',
  },
  {
    id: 'demo',
    label: 'Demo Snapshot Mode',
    description: 'Instant offline demo responses',
  },
];

export default function LoginPage({
  onLoginSuccess,
  themeMode,
  onToggleThemeMode,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [workspacePreset, setWorkspacePreset] = useState('demo-cafe');
  const [engineMode, setEngineMode] = useState('auto');
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleAutoFill = () => {
    setEmail(TEMP_DEMO_CREDENTIALS.email);
    setPassword(TEMP_DEMO_CREDENTIALS.password);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (
      cleanEmail !== TEMP_DEMO_CREDENTIALS.email ||
      cleanPassword !== TEMP_DEMO_CREDENTIALS.password
    ) {
      setError(
        'Invalid credentials. Use the temporary login details shown below or click "Auto-Fill Temp Login".'
      );
      return;
    }

    setError('');
    onLoginSuccess({
      email: cleanEmail,
      workspacePreset,
      engineMode,
    });
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-69px)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Column: Editorial Intro & Temporary Credentials Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-5"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F3E8FF]/90 px-3 py-1 text-xs font-bold text-[#121316]">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Marketing Assistant for Small Businesses
              </span>
              {onToggleThemeMode && (
                <button
                  type="button"
                  onClick={onToggleThemeMode}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/85 px-3 py-1 text-xs font-bold text-[#121316] transition hover:bg-[#121316] hover:text-white dark:border-white/20 dark:bg-white/10 dark:text-white"
                >
                  {themeMode === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-sky-600" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#121316] sm:text-4xl">
              Launch local campaigns in seconds.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Sign in and choose your starting workspace preset and AI engine mode before entering
              your marketing command center.
            </p>
          </div>

          {/* Temporary Login Credentials Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FEFCE8]/85 p-5 shadow-sm backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#121316] text-[#FEFCE8]">
                  <KeyRound className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#121316]">Temporary Login Details</h3>
                  <p className="text-[11px] text-slate-600">Hackathon & live demo access</p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAutoFill}
                className="rounded-xl border border-[#E2E8F0] bg-white/90 px-3 py-1.5 text-xs font-bold text-[#121316] shadow-sm transition-colors hover:bg-[#121316] hover:text-white"
              >
                ⚡ Auto-Fill Temp Login
              </motion.button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white/80 px-3.5 py-2.5">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Demo Email
                  </span>
                  <span className="font-mono text-sm font-bold text-[#121316]">
                    {TEMP_DEMO_CREDENTIALS.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', TEMP_DEMO_CREDENTIALS.email)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white/80 px-3.5 py-2.5">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Temporary Password
                  </span>
                  <span className="font-mono text-sm font-bold text-[#121316]">
                    {TEMP_DEMO_CREDENTIALS.password}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('password', TEMP_DEMO_CREDENTIALS.password)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white"
                >
                  {copiedField === 'password' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Pastel Glass Login & Workspace Configurator Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white/80 p-6 shadow-sm backdrop-blur-md sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-extrabold tracking-tight text-[#121316]">
                Sign in & Configure Session
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Select your workspace preset and AI engine mode below to enter the dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Credentials Inputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-700" />
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="demo@marketmate.ai"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/90 px-3.5 py-2.5 text-sm text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#121316]"
                  >
                    <Lock className="h-3.5 w-3.5 text-slate-700" />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Brew@2026"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/90 py-2.5 pl-3.5 pr-10 text-sm text-[#121316] placeholder-slate-400 transition focus:border-[#121316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#121316]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition hover:text-[#121316]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Workspace Preset Selection (Separated out of header!) */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#121316]">
                  <Store className="h-3.5 w-3.5" />
                  Select Starting Workspace
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WORKSPACE_PRESETS.map((preset) => {
                    const isSelected = workspacePreset === preset.id;
                    return (
                      <motion.button
                        key={preset.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setWorkspacePreset(preset.id)}
                        className={`relative rounded-2xl border p-3.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_22px_rgba(125,211,252,0.65)]'
                            : 'border-[#E2E8F0] bg-[#F3E8FF]/55 text-[#121316] hover:bg-[#F3E8FF]/85'
                        }`}
                      >
                        <p className="text-xs font-bold">{preset.label}</p>
                        <p
                          className={`mt-0.5 text-[11px] ${
                            isSelected ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {preset.description}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* AI Engine Mode Selection (Separated out of header!) */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#121316]">
                  <Cpu className="h-3.5 w-3.5" />
                  Select AI Engine Mode
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ENGINE_MODES.map((mode) => {
                    const isSelected = engineMode === mode.id;
                    return (
                      <motion.button
                        key={mode.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setEngineMode(mode.id)}
                        className={`relative rounded-2xl border p-3.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#BAE6FD]/85 bg-[#121316] text-white shadow-[0_0_22px_rgba(125,211,252,0.65)]'
                            : 'border-[#E2E8F0] bg-[#ECFDF5]/65 text-[#121316] hover:bg-[#ECFDF5]/95'
                        }`}
                      >
                        <p className="text-xs font-bold">{mode.label}</p>
                        <p
                          className={`mt-0.5 text-[11px] ${
                            isSelected ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {mode.description}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFF1F2] px-3.5 py-2.5 text-xs text-[#121316]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9D5FF]/60 bg-[#121316] px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(216,180,254,0.35)] transition hover:border-[#A7F3D0]/70 hover:bg-[#1b1d22]"
              >
                <span>Enter MarketMate Workspace</span>
                <ArrowRight className="h-4 w-4 text-[#F3E8FF]" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
