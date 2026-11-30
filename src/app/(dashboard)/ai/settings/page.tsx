'use client';

import { useState, useEffect } from 'react';
import { Cpu, Key, Sliders, ShieldAlert, CheckCircle2, RefreshCw, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface SettingsData {
  provider: 'gemini' | 'openai';
  api_key: string;
  temperature: number;
  auto_reply_mode: 'off' | 'suggest' | 'auto';
  reply_delay_seconds: number;
  has_key: boolean;
}

// Preset delay options shown as quick-select cards
const DELAY_PRESETS = [
  { label: 'Instant', seconds: 0, description: 'Reply immediately' },
  { label: '10 sec', seconds: 10, description: 'Very fast' },
  { label: '30 sec', seconds: 30, description: 'Natural pause' },
  { label: '1 min', seconds: 60, description: 'Relaxed pace' },
  { label: '3 min', seconds: 180, description: 'Busy look' },
  { label: 'Custom', seconds: -1, description: 'Set your own' },
];

export default function AISettingsPage() {
  const [provider, setProvider] = useState<'gemini' | 'openai'>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [autoReplyMode, setAutoReplyMode] = useState<'off' | 'suggest' | 'auto'>('off');
  const [replyDelay, setReplyDelay] = useState(0);
  const [customDelay, setCustomDelay] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/ai/settings');
        if (res.ok) {
          const data = await res.json();
          const s: SettingsData = data.settings;
          setProvider(s.provider);
          setTemperature(s.temperature);
          setAutoReplyMode(s.auto_reply_mode);
          setHasKey(s.has_key);
          const delay = s.reply_delay_seconds ?? 0;
          setReplyDelay(delay);
          // Check if the saved delay matches a preset
          const matchesPreset = DELAY_PRESETS.some(p => p.seconds === delay && p.seconds !== -1);
          if (!matchesPreset && delay > 0) {
            setIsCustom(true);
            setCustomDelay(String(delay));
          }
          if (s.has_key) {
            setApiKey(s.api_key);
          }
        }
      } catch (err) {
        console.error('Failed to load AI settings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleDelayPreset = (seconds: number) => {
    if (seconds === -1) {
      setIsCustom(true);
      setCustomDelay('');
    } else {
      setIsCustom(false);
      setReplyDelay(seconds);
    }
  };

  const getEffectiveDelay = () => {
    if (isCustom) {
      const v = parseInt(customDelay, 10);
      return isNaN(v) || v < 0 ? 0 : Math.min(v, 3600);
    }
    return replyDelay;
  };

  const formatDelay = (seconds: number) => {
    if (seconds === 0) return 'Instant';
    if (seconds < 60) return `${seconds}s`;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const effectiveDelay = getEffectiveDelay();

    try {
      const res = await fetch('/api/ai/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          api_key: apiKey,
          temperature,
          auto_reply_mode: autoReplyMode,
          reply_delay_seconds: effectiveDelay,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save settings.');
      }

      toast.success('AI Settings updated successfully!');
      setHasKey(data.settings.has_key);
      setApiKey(data.settings.api_key);
      setReplyDelay(data.settings.reply_delay_seconds ?? 0);
    } catch (err: unknown) {
      const error = err as Error;
      toast.error(error.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-3">
          <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-sm text-muted-foreground">Loading AI settings...</p>
        </div>
      </div>
    );
  }

  const effectiveDelay = getEffectiveDelay();

  return (
    <div className="flex-1 overflow-y-auto bg-background p-6 text-foreground">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 text-foreground">
            <Cpu className="h-6 w-6 text-primary" /> AI Settings
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Configure LLM credentials, adjust creativity temperature, and toggle automated WhatsApp response loops.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Provider and API Keys Card */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
              <Key className="h-5 w-5 text-primary" /> LLM Credentials
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">LLM Provider</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setProvider('gemini')}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition-all ${
                      provider === 'gemini'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Google Gemini 3.1 Flash-Lite
                  </button>
                  <button
                    type="button"
                    disabled
                    className="flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary p-4 text-sm font-semibold text-muted-foreground/60 cursor-not-allowed"
                  >
                    OpenAI GPT-4o-mini (Disabled)
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Google Gemini API Key</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder={hasKey ? '••••••••••••••••••••••••' : 'Enter AI-zaSy... key'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full rounded-xl border border-border bg-card pl-4 pr-12 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {hasKey && (
                    <div className="absolute inset-y-0 right-3 flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Used exclusively to run linguistic analyses and generate replies. Kept secure and private.
                </p>
              </div>
            </div>
          </div>

          {/* Model settings */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
              <Sliders className="h-5 w-5 text-primary" /> Style Parameters
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label className="font-medium text-muted-foreground">Creativity (Temperature)</label>
                  <span className="font-semibold text-primary">{temperature.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-primary bg-secondary h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Literal & Consistent</span>
                  <span>Creative & Varied</span>
                </div>
              </div>
            </div>
          </div>

          {/* Auto-reply loop selection */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
              <ShieldAlert className="h-5 w-5 text-primary" /> Auto Reply Mode
            </h2>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {/* OFF */}
                <button
                  type="button"
                  onClick={() => setAutoReplyMode('off')}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all ${
                    autoReplyMode === 'off'
                      ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="text-sm font-semibold text-foreground">OFF</span>
                  <span className="text-xs text-muted-foreground leading-normal">
                    AI replies are disabled. You type everything manually.
                  </span>
                </button>

                {/* SUGGEST */}
                <button
                  type="button"
                  onClick={() => setAutoReplyMode('suggest')}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all ${
                    autoReplyMode === 'suggest'
                      ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="text-sm font-semibold text-foreground">Suggest Drafts</span>
                  <span className="text-xs text-muted-foreground leading-normal">
                    AI drafts a reply in your message field. You review/edit before sending.
                  </span>
                </button>

                {/* AUTO */}
                <button
                  type="button"
                  onClick={() => setAutoReplyMode('auto')}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all ${
                    autoReplyMode === 'auto'
                      ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="text-sm font-semibold text-foreground">Full Auto-Send</span>
                  <span className="text-xs text-muted-foreground leading-normal">
                    AI automatically sends the reply as soon as an inbound WhatsApp message arrives.
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Reply Delay Card */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                  <Clock className="h-5 w-5 text-primary" /> Reply Delay
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Set how long the AI waits before sending an auto-reply. A natural delay makes responses feel more human.
                </p>
              </div>
              {/* Live badge showing current delay */}
              <span className="shrink-0 mt-1 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-sm font-semibold text-primary">
                {formatDelay(effectiveDelay)}
              </span>
            </div>

            {/* Preset buttons */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {DELAY_PRESETS.map((preset) => {
                const isActive =
                  preset.seconds === -1
                    ? isCustom
                    : !isCustom && replyDelay === preset.seconds;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleDelayPreset(preset.seconds)}
                    className={`flex flex-col items-center gap-0.5 rounded-xl border py-3 px-2 text-center transition-all ${
                      isActive
                        ? 'border-primary bg-primary/10 ring-1 ring-primary'
                        : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5'
                    }`}
                  >
                    <span className={`text-sm font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}>
                      {preset.label}
                    </span>
                    <span className="text-[10px] text-muted-foreground leading-tight">{preset.description}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom input */}
            {isCustom && (
              <div className="flex items-center gap-3 pt-1">
                <div className="relative flex-1">
                  <input
                    type="number"
                    min="0"
                    max="3600"
                    placeholder="e.g. 45"
                    value={customDelay}
                    onChange={(e) => setCustomDelay(e.target.value)}
                    className="w-full rounded-xl border border-primary bg-card pl-4 pr-16 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <span className="absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                    seconds
                  </span>
                </div>
                {customDelay && !isNaN(parseInt(customDelay)) && (
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    = {formatDelay(Math.min(parseInt(customDelay), 3600))}
                  </span>
                )}
              </div>
            )}

            {/* Visual timeline */}
            <div className="rounded-xl bg-secondary/50 border border-border p-4 text-xs text-muted-foreground space-y-1">
              <p className="font-medium text-foreground text-sm mb-2">How it works</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span>Customer sends a message</span>
              </div>
              <div className="flex items-center gap-2 pl-1">
                <div className="w-0.5 h-4 bg-border ml-0.5" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span>
                  AI generates reply{' '}
                  {effectiveDelay > 0 && (
                    <span className="text-primary font-medium">
                      → waits {formatDelay(effectiveDelay)}
                    </span>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2 pl-1">
                <div className="w-0.5 h-4 bg-border ml-0.5" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                <span>Reply is sent to customer</span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 btn-bmw-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Saving Configuration...
              </>
            ) : (
              'Save AI Settings'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
