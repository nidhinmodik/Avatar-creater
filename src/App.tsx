import { useState, useCallback } from 'react';
import { AvatarPreview } from './components/AvatarPreview';
import { ControlPanel } from './components/ControlPanel';
import { useTheme } from './context/ThemeContext';
import { AvatarConfig, defaultConfig, SKIN_TONES, HAIR_COLORS, EYE_COLORS, BG_COLORS } from './types';

export function App() {
  const [config, setConfig] = useState<AvatarConfig>(defaultConfig);
  const [showExport, setShowExport] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();

  const handleRandomize = useCallback(() => {
    const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

    setConfig({
      faceShape: pick(['round', 'oval', 'square', 'heart', 'long'] as const),
      hairStyle: pick(['short', 'medium', 'long', 'curly', 'buzz', 'mohawk', 'bald', 'ponytail'] as const),
      hairColor: pick(HAIR_COLORS),
      eyeStyle: pick(['normal', 'round', 'narrow', 'wink', 'closed', 'surprised'] as const),
      eyeColor: pick(EYE_COLORS),
      accessory: pick(['none', 'glasses', 'sunglasses', 'hat', 'earrings', 'headband'] as const),
      skinTone: pick(SKIN_TONES),
      mouthStyle: pick(['smile', 'neutral', 'open', 'smirk', 'sad'] as const),
      noseStyle: pick(['normal', 'small', 'wide', 'pointed'] as const),
      backgroundColor: pick(BG_COLORS),
    });
  }, []);

  const handleReset = () => setConfig(defaultConfig);

  const handleExport = () => {
    const svgEl = document.querySelector('.avatar-preview svg');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-avatar.svg';
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(true);
    setTimeout(() => setShowExport(false), 2000);
  };

  // Suppress unused variable warning
  void theme;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950'
        : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-10 backdrop-blur-md border-b transition-colors duration-300 ${
        isDark
          ? 'bg-gray-900/80 border-gray-700/60'
          : 'bg-white/80 border-gray-200/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-white text-xl">🎭</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Avatar Creator
              </h1>
              <p className={`text-xs hidden sm:block transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Design your perfect avatar
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className={`relative w-16 h-9 rounded-full p-1 transition-all duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isDark
                  ? 'bg-indigo-600 focus:ring-indigo-400 focus:ring-offset-gray-900'
                  : 'bg-amber-400 focus:ring-amber-300 focus:ring-offset-white'
              }`}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 ease-in-out shadow-md ${
                  isDark
                    ? 'translate-x-7 bg-gray-900'
                    : 'translate-x-0 bg-white'
                }`}
              >
                <span className="text-sm transition-all duration-300">
                  {isDark ? '🌙' : '☀️'}
                </span>
              </div>
              {/* Stars in dark mode */}
              {isDark && (
                <>
                  <span className="absolute top-1.5 left-2 w-1 h-1 bg-white rounded-full animate-pulse" />
                  <span className="absolute top-4 left-4 w-0.5 h-0.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <span className="absolute bottom-2 left-2.5 w-0.5 h-0.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.6s' }} />
                </>
              )}
            </button>

            <button
              onClick={handleRandomize}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm font-medium shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              🎲 <span className="hidden sm:inline">Random</span>
            </button>
            <button
              onClick={handleReset}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                isDark
                  ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              ↩️ <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-white text-sm font-medium shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-200 hover:scale-105 active:scale-95 relative"
            >
              {showExport ? '✅ Saved!' : '💾'} <span className="hidden sm:inline">{showExport ? '' : 'Export'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Preview */}
          <div className="lg:w-1/2 xl:w-2/5">
            <div className="sticky top-20">
              <div className={`rounded-3xl shadow-xl overflow-hidden border transition-colors duration-300 ${
                isDark
                  ? 'bg-gray-800 shadow-black/30 border-gray-700'
                  : 'bg-white shadow-gray-200/50 border-gray-100'
              }`}>
                <div className={`p-2 border-b flex items-center gap-2 transition-colors duration-300 ${
                  isDark ? 'bg-gray-800/80 border-gray-700' : 'bg-gray-50 border-gray-100'
                }`}>
                  <div className="flex gap-1.5 ml-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className={`text-xs mx-auto transition-colors duration-300 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    Live Preview
                  </span>
                </div>
                <div
                  className="avatar-preview p-6 flex items-center justify-center transition-colors duration-300"
                  style={{
                    background: isDark
                      ? `linear-gradient(135deg, ${config.backgroundColor}20, ${config.backgroundColor}40)`
                      : `linear-gradient(135deg, ${config.backgroundColor}40, ${config.backgroundColor}80)`,
                  }}
                >
                  <div className="w-full max-w-sm transition-all duration-300">
                    <AvatarPreview config={config} />
                  </div>
                </div>
              </div>

              {/* Config Summary */}
              <div className={`mt-4 p-4 backdrop-blur-sm rounded-2xl border transition-colors duration-300 ${
                isDark
                  ? 'bg-gray-800/60 border-gray-700/60'
                  : 'bg-white/60 border-gray-200/60'
              }`}>
                <div className="flex flex-wrap gap-2">
                  <Tag label="Face" value={config.faceShape} isDark={isDark} />
                  <Tag label="Hair" value={config.hairStyle} isDark={isDark} />
                  <Tag label="Eyes" value={config.eyeStyle} isDark={isDark} />
                  <Tag label="Mouth" value={config.mouthStyle} isDark={isDark} />
                  <Tag label="Nose" value={config.noseStyle} isDark={isDark} />
                  <Tag label="Accessory" value={config.accessory} isDark={isDark} />
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:w-1/2 xl:w-3/5">
            <div className={`rounded-3xl shadow-xl overflow-hidden border min-h-[500px] transition-colors duration-300 ${
              isDark
                ? 'bg-gray-800 shadow-black/30 border-gray-700'
                : 'bg-white shadow-gray-200/50 border-gray-100'
            }`}>
              <ControlPanel config={config} onChange={setConfig} isDark={isDark} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`text-center py-6 text-sm transition-colors duration-300 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
        Made with ❤️ • Customize every detail of your avatar
      </footer>
    </div>
  );
}

function Tag({ label, value, isDark }: { label: string; value: string; isDark: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors duration-300 ${
      isDark
        ? 'bg-indigo-900/50 text-indigo-300'
        : 'bg-indigo-50 text-indigo-700'
    }`}>
      <span className={isDark ? 'text-indigo-500' : 'text-indigo-400'}>{label}:</span>
      <span className="capitalize">{value}</span>
    </span>
  );
}
