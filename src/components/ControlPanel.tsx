import { AvatarConfig, FaceShape, HairStyle, EyeStyle, Accessory, MouthStyle, NoseStyle, SKIN_TONES, HAIR_COLORS, EYE_COLORS, BG_COLORS } from '../types';
import { useState } from 'react';

interface Props {
  config: AvatarConfig;
  onChange: (config: AvatarConfig) => void;
  isDark: boolean;
}

type TabId = 'face' | 'hair' | 'eyes' | 'mouth' | 'nose' | 'accessories' | 'colors';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'face', label: 'Face', icon: '😊' },
  { id: 'hair', label: 'Hair', icon: '💇' },
  { id: 'eyes', label: 'Eyes', icon: '👁️' },
  { id: 'mouth', label: 'Mouth', icon: '👄' },
  { id: 'nose', label: 'Nose', icon: '👃' },
  { id: 'accessories', label: 'Extras', icon: '👓' },
  { id: 'colors', label: 'Colors', icon: '🎨' },
];

export function ControlPanel({ config, onChange, isDark }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('face');

  const update = <K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className={`flex flex-wrap gap-1 p-3 backdrop-blur-sm border-b transition-colors duration-300 ${
        isDark
          ? 'bg-gray-800/60 border-gray-700/60'
          : 'bg-white/60 border-gray-200/60'
      }`}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? isDark
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 scale-105'
                  : 'bg-indigo-500 text-white shadow-lg shadow-indigo-200 scale-105'
                : isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-gray-100'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'face' && (
          <Section title="Face Shape" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'round', label: 'Round', icon: '⚪' },
                { value: 'oval', label: 'Oval', icon: '🥚' },
                { value: 'square', label: 'Square', icon: '⬜' },
                { value: 'heart', label: 'Heart', icon: '💜' },
                { value: 'long', label: 'Long', icon: '📏' },
              ]}
              value={config.faceShape}
              onChange={(v) => update('faceShape', v as FaceShape)}
              isDark={isDark}
            />
            <div className="mt-4">
              <h4 className={`text-sm font-medium mb-2 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Skin Tone
              </h4>
              <ColorPicker
                colors={SKIN_TONES}
                value={config.skinTone}
                onChange={(v) => update('skinTone', v)}
                size="lg"
                isDark={isDark}
              />
            </div>
          </Section>
        )}

        {activeTab === 'hair' && (
          <Section title="Hair Style" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'short', label: 'Short', icon: '✂️' },
                { value: 'medium', label: 'Medium', icon: '💇' },
                { value: 'long', label: 'Long', icon: '👩' },
                { value: 'curly', label: 'Curly', icon: '🌀' },
                { value: 'buzz', label: 'Buzz', icon: '🪒' },
                { value: 'mohawk', label: 'Mohawk', icon: '🦔' },
                { value: 'ponytail', label: 'Ponytail', icon: '🎀' },
                { value: 'bald', label: 'Bald', icon: '🧑‍🦲' },
              ]}
              value={config.hairStyle}
              onChange={(v) => update('hairStyle', v as HairStyle)}
              isDark={isDark}
            />
            <div className="mt-4">
              <h4 className={`text-sm font-medium mb-2 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Hair Color
              </h4>
              <ColorPicker
                colors={HAIR_COLORS}
                value={config.hairColor}
                onChange={(v) => update('hairColor', v)}
                isDark={isDark}
              />
            </div>
          </Section>
        )}

        {activeTab === 'eyes' && (
          <Section title="Eye Style" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'normal', label: 'Normal', icon: '👁️' },
                { value: 'round', label: 'Round', icon: '🔵' },
                { value: 'narrow', label: 'Narrow', icon: '😑' },
                { value: 'wink', label: 'Wink', icon: '😉' },
                { value: 'closed', label: 'Closed', icon: '😌' },
                { value: 'surprised', label: 'Surprised', icon: '😲' },
              ]}
              value={config.eyeStyle}
              onChange={(v) => update('eyeStyle', v as EyeStyle)}
              isDark={isDark}
            />
            <div className="mt-4">
              <h4 className={`text-sm font-medium mb-2 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Eye Color
              </h4>
              <ColorPicker
                colors={EYE_COLORS}
                value={config.eyeColor}
                onChange={(v) => update('eyeColor', v)}
                isDark={isDark}
              />
            </div>
          </Section>
        )}

        {activeTab === 'mouth' && (
          <Section title="Mouth Style" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'smile', label: 'Smile', icon: '😊' },
                { value: 'neutral', label: 'Neutral', icon: '😐' },
                { value: 'open', label: 'Open', icon: '😮' },
                { value: 'smirk', label: 'Smirk', icon: '😏' },
                { value: 'sad', label: 'Sad', icon: '😢' },
              ]}
              value={config.mouthStyle}
              onChange={(v) => update('mouthStyle', v as MouthStyle)}
              isDark={isDark}
            />
          </Section>
        )}

        {activeTab === 'nose' && (
          <Section title="Nose Style" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'normal', label: 'Normal', icon: '👃' },
                { value: 'small', label: 'Small', icon: '·' },
                { value: 'wide', label: 'Wide', icon: '🔲' },
                { value: 'pointed', label: 'Pointed', icon: '🔻' },
              ]}
              value={config.noseStyle}
              onChange={(v) => update('noseStyle', v as NoseStyle)}
              isDark={isDark}
            />
          </Section>
        )}

        {activeTab === 'accessories' && (
          <Section title="Accessories" isDark={isDark}>
            <OptionGrid
              options={[
                { value: 'none', label: 'None', icon: '❌' },
                { value: 'glasses', label: 'Glasses', icon: '👓' },
                { value: 'sunglasses', label: 'Shades', icon: '🕶️' },
                { value: 'hat', label: 'Hat', icon: '🎩' },
                { value: 'earrings', label: 'Earrings', icon: '💎' },
                { value: 'headband', label: 'Headband', icon: '🎀' },
              ]}
              value={config.accessory}
              onChange={(v) => update('accessory', v as Accessory)}
              isDark={isDark}
            />
          </Section>
        )}

        {activeTab === 'colors' && (
          <Section title="Background Color" isDark={isDark}>
            <ColorPicker
              colors={BG_COLORS}
              value={config.backgroundColor}
              onChange={(v) => update('backgroundColor', v)}
              size="lg"
              isDark={isDark}
            />
          </Section>
        )}
      </div>
    </div>
  );
}

function Section({ title, children, isDark }: { title: string; children: React.ReactNode; isDark: boolean }) {
  return (
    <div>
      <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function OptionGrid({ options, value, onChange, isDark }: {
  options: { value: string; label: string; icon: string }[];
  value: string;
  onChange: (value: string) => void;
  isDark: boolean;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
            value === opt.value
              ? isDark
                ? 'border-indigo-400 bg-indigo-950/50 shadow-md shadow-indigo-900/30 scale-105'
                : 'border-indigo-500 bg-indigo-50 shadow-md shadow-indigo-100 scale-105'
              : isDark
                ? 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:shadow-sm hover:bg-gray-700'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
          }`}
        >
          <span className="text-2xl">{opt.icon}</span>
          <span className={`text-xs font-medium transition-colors duration-300 ${
            value === opt.value
              ? isDark ? 'text-indigo-300' : 'text-indigo-700'
              : isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {opt.label}
          </span>
        </button>
      ))}
    </div>
  );
}

function ColorPicker({ colors, value, onChange, size = 'md', isDark }: {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
  size?: 'md' | 'lg';
  isDark: boolean;
}) {
  const sizeClass = size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map(color => (
        <button
          key={color}
          onClick={() => onChange(color)}
          className={`${sizeClass} rounded-full border-3 transition-all duration-200 hover:scale-110 ${
            value === color
              ? isDark
                ? 'border-indigo-400 ring-2 ring-indigo-500/50 ring-offset-2 ring-offset-gray-800 scale-110'
                : 'border-indigo-500 ring-2 ring-indigo-300 ring-offset-2 scale-110'
              : isDark
                ? 'border-gray-600 hover:border-gray-400'
                : 'border-gray-200 hover:border-gray-400'
          }`}
          style={{ backgroundColor: color }}
          title={color}
        />
      ))}
    </div>
  );
}
