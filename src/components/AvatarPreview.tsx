import { AvatarConfig } from '../types';

interface Props {
  config: AvatarConfig;
}

export function AvatarPreview({ config }: Props) {
  const { faceShape, hairStyle, hairColor, eyeStyle, eyeColor, accessory, skinTone, mouthStyle, noseStyle, backgroundColor } = config;

  // Darken skin tone for shadow
  const shadowColor = adjustBrightness(skinTone, -30);

  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="skinGrad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor={adjustBrightness(skinTone, 10)} />
          <stop offset="100%" stopColor={skinTone} />
        </radialGradient>
        <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9999" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FF9999" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={adjustBrightness(hairColor, 20)} />
          <stop offset="100%" stopColor={hairColor} />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#00000030" />
        </filter>
        <clipPath id="faceClip">
          {renderFaceShape(faceShape, true)}
        </clipPath>
      </defs>

      {/* Background */}
      <rect width="400" height="400" rx="40" fill={backgroundColor} />
      <circle cx="80" cy="80" r="60" fill={adjustBrightness(backgroundColor, -5)} opacity="0.5" />
      <circle cx="340" cy="320" r="80" fill={adjustBrightness(backgroundColor, -5)} opacity="0.5" />

      {/* Neck */}
      <g filter="url(#shadow)">
        <rect x="165" y="290" width="70" height="60" rx="20" fill={skinTone} />
        <rect x="165" y="295" width="70" height="30" fill={skinTone} />
      </g>

      {/* Shoulders */}
      <ellipse cx="200" cy="370" rx="110" ry="50" fill={adjustBrightness(backgroundColor, -20)} />
      <ellipse cx="200" cy="368" rx="108" ry="48" fill="#6C7A89" />
      <ellipse cx="200" cy="365" rx="105" ry="45" fill="#7F8C8D" />

      {/* Ears */}
      <g>
        <ellipse cx="100" cy="220" rx="18" ry="25" fill={skinTone} stroke={shadowColor} strokeWidth="1" />
        <ellipse cx="100" cy="220" rx="10" ry="15" fill={shadowColor} opacity="0.2" />
        <ellipse cx="300" cy="220" rx="18" ry="25" fill={skinTone} stroke={shadowColor} strokeWidth="1" />
        <ellipse cx="300" cy="220" rx="10" ry="15" fill={shadowColor} opacity="0.2" />
      </g>

      {/* Earrings */}
      {accessory === 'earrings' && (
        <g>
          <circle cx="98" cy="250" r="8" fill="none" stroke="#FFD700" strokeWidth="3" />
          <circle cx="98" cy="258" r="3" fill="#FFD700" />
          <circle cx="302" cy="250" r="8" fill="none" stroke="#FFD700" strokeWidth="3" />
          <circle cx="302" cy="258" r="3" fill="#FFD700" />
        </g>
      )}

      {/* Face */}
      <g filter="url(#shadow)">
        {renderFaceShape(faceShape, false, skinTone, shadowColor)}
      </g>

      {/* Cheeks */}
      <ellipse cx="145" cy="250" rx="22" ry="15" fill="url(#cheekGrad)" />
      <ellipse cx="255" cy="250" rx="22" ry="15" fill="url(#cheekGrad)" />

      {/* Hair (back layer for some styles) */}
      {renderHairBack(hairStyle, hairColor)}

      {/* Eyes */}
      {renderEyes(eyeStyle, eyeColor)}

      {/* Eyebrows */}
      {renderEyebrows(hairColor)}

      {/* Nose */}
      {renderNose(noseStyle, shadowColor)}

      {/* Mouth */}
      {renderMouth(mouthStyle)}

      {/* Hair (front layer) */}
      {renderHairFront(hairStyle, hairColor)}

      {/* Accessories */}
      {renderAccessory(accessory)}
    </svg>
  );
}

function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}

function renderFaceShape(shape: string, clipOnly: boolean, _fill?: string, _stroke?: string) {
  const props = clipOnly ? {} : { fill: "url(#skinGrad)", stroke: _stroke, strokeWidth: 1.5 };

  switch (shape) {
    case 'round':
      return <ellipse cx={200} cy={220} rx={100} ry={105} {...props} />;
    case 'oval':
      return <ellipse cx={200} cy={215} rx={90} ry={115} {...props} />;
    case 'square':
      return <rect x={110} y={115} width={180} height={200} rx={30} {...props} />;
    case 'heart':
      return (
        <path d={`M200 330 
          C140 310 100 270 100 210 
          C100 170 120 130 160 120 
          C180 115 195 125 200 140 
          C205 125 220 115 240 120 
          C280 130 300 170 300 210 
          C300 270 260 310 200 330Z`}
          {...props} />
      );
    case 'long':
      return <ellipse cx={200} cy={210} rx={85} ry={125} {...props} />;
    default:
      return <ellipse cx={200} cy={220} rx={100} ry={105} {...props} />;
  }
}

function renderEyes(style: string, color: string) {
  const leftX = 160;
  const rightX = 240;
  const eyeY = 210;

  switch (style) {
    case 'normal':
      return (
        <g>
          {/* Left eye */}
          <ellipse cx={leftX} cy={eyeY} rx={18} ry={14} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={leftX + 2} cy={eyeY} r={8} fill={color} />
          <circle cx={leftX + 2} cy={eyeY} r={5} fill="#111" />
          <circle cx={leftX + 5} cy={eyeY - 3} r={2.5} fill="white" />
          {/* Right eye */}
          <ellipse cx={rightX} cy={eyeY} rx={18} ry={14} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={rightX + 2} cy={eyeY} r={8} fill={color} />
          <circle cx={rightX + 2} cy={eyeY} r={5} fill="#111" />
          <circle cx={rightX + 5} cy={eyeY - 3} r={2.5} fill="white" />
        </g>
      );
    case 'round':
      return (
        <g>
          <ellipse cx={leftX} cy={eyeY} rx={20} ry={18} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={leftX + 2} cy={eyeY + 1} r={10} fill={color} />
          <circle cx={leftX + 2} cy={eyeY + 1} r={6} fill="#111" />
          <circle cx={leftX + 5} cy={eyeY - 3} r={3} fill="white" />
          <ellipse cx={rightX} cy={eyeY} rx={20} ry={18} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={rightX + 2} cy={eyeY + 1} r={10} fill={color} />
          <circle cx={rightX + 2} cy={eyeY + 1} r={6} fill="#111" />
          <circle cx={rightX + 5} cy={eyeY - 3} r={3} fill="white" />
        </g>
      );
    case 'narrow':
      return (
        <g>
          <ellipse cx={leftX} cy={eyeY} rx={20} ry={8} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={leftX + 2} cy={eyeY} r={6} fill={color} />
          <circle cx={leftX + 2} cy={eyeY} r={4} fill="#111" />
          <circle cx={leftX + 4} cy={eyeY - 2} r={2} fill="white" />
          <ellipse cx={rightX} cy={eyeY} rx={20} ry={8} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={rightX + 2} cy={eyeY} r={6} fill={color} />
          <circle cx={rightX + 2} cy={eyeY} r={4} fill="#111" />
          <circle cx={rightX + 4} cy={eyeY - 2} r={2} fill="white" />
        </g>
      );
    case 'wink':
      return (
        <g>
          <ellipse cx={leftX} cy={eyeY} rx={18} ry={14} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={leftX + 2} cy={eyeY} r={8} fill={color} />
          <circle cx={leftX + 2} cy={eyeY} r={5} fill="#111" />
          <circle cx={leftX + 5} cy={eyeY - 3} r={2.5} fill="white" />
          {/* Winking right eye */}
          <path d={`M${rightX - 18} ${eyeY} Q${rightX} ${eyeY + 12} ${rightX + 18} ${eyeY}`} fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'closed':
      return (
        <g>
          <path d={`M${leftX - 18} ${eyeY} Q${leftX} ${eyeY + 10} ${leftX + 18} ${eyeY}`} fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M${rightX - 18} ${eyeY} Q${rightX} ${eyeY + 10} ${rightX + 18} ${eyeY}`} fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'surprised':
      return (
        <g>
          <ellipse cx={leftX} cy={eyeY} rx={22} ry={22} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={leftX} cy={eyeY + 2} r={11} fill={color} />
          <circle cx={leftX} cy={eyeY + 2} r={7} fill="#111" />
          <circle cx={leftX + 4} cy={eyeY - 3} r={3.5} fill="white" />
          <ellipse cx={rightX} cy={eyeY} rx={22} ry={22} fill="white" stroke="#333" strokeWidth="1.5" />
          <circle cx={rightX} cy={eyeY + 2} r={11} fill={color} />
          <circle cx={rightX} cy={eyeY + 2} r={7} fill="#111" />
          <circle cx={rightX + 4} cy={eyeY - 3} r={3.5} fill="white" />
        </g>
      );
    default:
      return null;
  }
}

function renderEyebrows(color: string) {
  const browColor = adjustBrightness(color, -10);
  return (
    <g>
      <path d="M138 188 Q160 178 182 185" fill="none" stroke={browColor} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M218 185 Q240 178 262 188" fill="none" stroke={browColor} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function renderNose(style: string, shadowColor: string) {
  const noseY = 240;

  switch (style) {
    case 'normal':
      return (
        <g>
          <path d={`M196 ${noseY - 10} Q192 ${noseY + 5} 188 ${noseY + 8} Q196 ${noseY + 12} 204 ${noseY + 12} Q212 ${noseY + 8} 208 ${noseY + 5} Q204 ${noseY - 10} 200 ${noseY - 15}`}
            fill="none" stroke={shadowColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </g>
      );
    case 'small':
      return (
        <g>
          <circle cx={196} cy={noseY + 4} r={3} fill="none" stroke={shadowColor} strokeWidth="1.5" opacity="0.4" />
          <circle cx={204} cy={noseY + 4} r={3} fill="none" stroke={shadowColor} strokeWidth="1.5" opacity="0.4" />
        </g>
      );
    case 'wide':
      return (
        <g>
          <path d={`M192 ${noseY - 5} Q185 ${noseY + 8} 182 ${noseY + 10} Q195 ${noseY + 16} 205 ${noseY + 16} Q218 ${noseY + 10} 212 ${noseY + 8} Q208 ${noseY - 5} 200 ${noseY - 10}`}
            fill="none" stroke={shadowColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </g>
      );
    case 'pointed':
      return (
        <g>
          <path d={`M200 ${noseY - 15} L193 ${noseY + 8} Q200 ${noseY + 12} 207 ${noseY + 8} Z`}
            fill="none" stroke={shadowColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    default:
      return null;
  }
}

function renderMouth(style: string) {
  const mouthY = 270;

  switch (style) {
    case 'smile':
      return (
        <g>
          <path d={`M170 ${mouthY} Q200 ${mouthY + 28} 230 ${mouthY}`}
            fill="#E85D75" stroke="#C44D65" strokeWidth="1.5" strokeLinecap="round" />
          <path d={`M175 ${mouthY + 2} Q200 ${mouthY + 10} 225 ${mouthY + 2}`}
            fill="white" opacity="0.8" />
        </g>
      );
    case 'neutral':
      return (
        <path d={`M175 ${mouthY + 5} L225 ${mouthY + 5}`}
          fill="none" stroke="#C44D65" strokeWidth="3" strokeLinecap="round" />
      );
    case 'open':
      return (
        <g>
          <ellipse cx={200} cy={mouthY + 8} rx={22} ry={18} fill="#8B0000" stroke="#C44D65" strokeWidth="1.5" />
          <ellipse cx={200} cy={mouthY + 15} rx={14} ry={8} fill="#E85D75" />
          <path d={`M178 ${mouthY + 5} Q200 ${mouthY - 2} 222 ${mouthY + 5}`}
            fill="white" opacity="0.9" />
        </g>
      );
    case 'smirk':
      return (
        <path d={`M175 ${mouthY + 5} Q195 ${mouthY + 5} 225 ${mouthY - 3}`}
          fill="none" stroke="#C44D65" strokeWidth="3" strokeLinecap="round" />
      );
    case 'sad':
      return (
        <path d={`M170 ${mouthY + 15} Q200 ${mouthY - 5} 230 ${mouthY + 15}`}
          fill="none" stroke="#C44D65" strokeWidth="3" strokeLinecap="round" />
      );
    default:
      return null;
  }
}

function renderHairBack(style: string, color: string) {
  const darkColor = adjustBrightness(color, -20);

  switch (style) {
    case 'long':
      return (
        <g>
          <path d="M95 170 Q85 250 90 340 Q95 360 115 360 Q110 280 115 200 Z" fill={color} />
          <path d="M305 170 Q315 250 310 340 Q305 360 285 360 Q290 280 285 200 Z" fill={color} />
          <path d="M95 170 Q85 250 90 340" fill="none" stroke={darkColor} strokeWidth="1" opacity="0.3" />
          <path d="M305 170 Q315 250 310 340" fill="none" stroke={darkColor} strokeWidth="1" opacity="0.3" />
        </g>
      );
    case 'ponytail':
      return (
        <g>
          <ellipse cx={200} cy={105} rx={30} ry={20} fill={color} />
          <path d="M190 95 Q200 30 220 50 Q240 70 215 100" fill={color} stroke={darkColor} strokeWidth="1" />
          <path d="M195 55 Q200 20 215 40" fill="none" stroke={darkColor} strokeWidth="1" opacity="0.4" />
        </g>
      );
    default:
      return null;
  }
}

function renderHairFront(style: string, color: string) {
  const darkColor = adjustBrightness(color, -20);
  const lightColor = adjustBrightness(color, 30);

  switch (style) {
    case 'short':
      return (
        <g>
          <path d="M105 200 Q100 160 115 130 Q135 100 170 95 Q200 90 230 95 Q265 100 285 130 Q300 160 295 200 Q280 170 260 155 Q230 140 200 138 Q170 140 140 155 Q120 170 105 200Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          <path d="M140 130 Q170 115 200 112 Q230 115 260 130" fill="none" stroke={lightColor} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case 'medium':
      return (
        <g>
          <path d="M100 220 Q95 170 110 135 Q130 100 165 90 Q200 82 235 90 Q270 100 290 135 Q305 170 300 220 Q290 185 270 165 Q240 145 200 140 Q160 145 130 165 Q110 185 100 220Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          {/* Side hair */}
          <path d="M100 220 Q95 240 98 260 Q105 250 108 230 Q106 215 100 220Z" fill={color} />
          <path d="M300 220 Q305 240 302 260 Q295 250 292 230 Q294 215 300 220Z" fill={color} />
          <path d="M150 110 Q180 95 210 95 Q240 98 265 115" fill="none" stroke={lightColor} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case 'long':
      return (
        <g>
          <path d="M100 220 Q92 170 110 130 Q130 95 165 85 Q200 78 235 85 Q270 95 290 130 Q308 170 300 220 Q290 180 265 160 Q235 142 200 138 Q165 142 135 160 Q110 180 100 220Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          <path d="M145 105 Q175 88 205 88 Q235 90 260 108" fill="none" stroke={lightColor} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case 'curly':
      return (
        <g>
          <path d="M100 230 Q88 180 108 135 Q128 95 168 82 Q200 75 232 82 Q272 95 292 135 Q312 180 300 230 Q285 190 260 165 Q230 145 200 140 Q170 145 140 165 Q115 190 100 230Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          {/* Curly bumps */}
          <circle cx={108} cy={155} r={18} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={120} cy={125} r={20} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={150} cy={100} r={22} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={185} cy={88} r={22} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={215} cy={88} r={22} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={250} cy={100} r={22} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={280} cy={125} r={20} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={292} cy={155} r={18} fill={color} stroke={darkColor} strokeWidth="0.5" />
          {/* Side curls */}
          <circle cx={95} cy={195} r={16} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={92} cy={230} r={16} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={95} cy={260} r={14} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={305} cy={195} r={16} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={308} cy={230} r={16} fill={color} stroke={darkColor} strokeWidth="0.5" />
          <circle cx={305} cy={260} r={14} fill={color} stroke={darkColor} strokeWidth="0.5" />
        </g>
      );
    case 'buzz':
      return (
        <g>
          <path d="M108 210 Q102 170 115 138 Q135 108 170 100 Q200 95 230 100 Q265 108 285 138 Q298 170 292 210 Q282 178 262 162 Q235 148 200 145 Q165 148 138 162 Q118 178 108 210Z"
            fill={color} stroke={darkColor} strokeWidth="1" opacity="0.9" />
          {/* Stubble texture */}
          {Array.from({ length: 30 }).map((_, i) => {
            const angle = (i / 30) * Math.PI;
            const rx = 85 + Math.random() * 10;
            const ry = 50 + Math.random() * 10;
            const cx = 200 + Math.cos(angle + Math.PI) * rx;
            const cy = 170 + Math.sin(angle + Math.PI) * ry;
            return <circle key={i} cx={cx} cy={cy} r={1.5} fill={darkColor} opacity="0.3" />;
          })}
        </g>
      );
    case 'mohawk':
      return (
        <g>
          <path d="M170 130 Q175 50 195 30 Q200 25 205 30 Q225 50 230 130 Q215 120 200 118 Q185 120 170 130Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          <path d="M180 120 Q182 65 198 40" fill="none" stroke={lightColor} strokeWidth="2" opacity="0.3" />
          {/* Shaved sides */}
          <path d="M105 210 Q100 175 115 142 Q130 115 160 108 Q170 120 168 135 Q130 148 115 175 Q108 192 105 210Z"
            fill={color} opacity="0.3" stroke={darkColor} strokeWidth="0.5" />
          <path d="M295 210 Q300 175 285 142 Q270 115 240 108 Q230 120 232 135 Q270 148 285 175 Q292 192 295 210Z"
            fill={color} opacity="0.3" stroke={darkColor} strokeWidth="0.5" />
        </g>
      );
    case 'ponytail':
      return (
        <g>
          <path d="M105 210 Q98 170 112 135 Q132 100 168 90 Q200 84 232 90 Q268 100 288 135 Q302 170 295 210 Q285 180 262 162 Q235 145 200 140 Q165 145 138 162 Q115 180 105 210Z"
            fill={color} stroke={darkColor} strokeWidth="1" />
          <path d="M148 108 Q178 90 208 90 Q238 93 262 112" fill="none" stroke={lightColor} strokeWidth="2" opacity="0.3" />
        </g>
      );
    case 'bald':
      return (
        <g>
          {/* Subtle hairline */}
          <path d="M115 180 Q120 155 140 140 Q165 128 200 125 Q235 128 260 140 Q280 155 285 180"
            fill="none" stroke={adjustBrightness(color, 50)} strokeWidth="1.5" opacity="0.15" strokeDasharray="3 5" />
        </g>
      );
    default:
      return null;
  }
}

function renderAccessory(accessory: string) {
  switch (accessory) {
    case 'glasses':
      return (
        <g>
          <rect x={132} y={198} width={46} height={32} rx={8} fill="none" stroke="#333" strokeWidth="3" />
          <rect x={222} y={198} width={46} height={32} rx={8} fill="none" stroke="#333" strokeWidth="3" />
          <line x1={178} y1={212} x2={222} y2={212} stroke="#333" strokeWidth="3" />
          <line x1={132} y1={212} x2={112} y2={208} stroke="#333" strokeWidth="2.5" />
          <line x1={268} y1={212} x2={288} y2={208} stroke="#333" strokeWidth="2.5" />
          {/* Lens reflection */}
          <path d="M140 204 L148 204" stroke="white" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />
          <path d="M230 204 L238 204" stroke="white" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />
        </g>
      );
    case 'sunglasses':
      return (
        <g>
          <path d="M128 200 Q130 195 140 193 L170 193 Q180 195 180 200 L178 225 Q176 233 168 235 L140 235 Q132 233 130 225 Z"
            fill="#222" stroke="#111" strokeWidth="2" opacity="0.85" />
          <path d="M220 200 Q222 195 232 193 L262 193 Q272 195 272 200 L270 225 Q268 233 260 235 L232 235 Q224 233 222 225 Z"
            fill="#222" stroke="#111" strokeWidth="2" opacity="0.85" />
          <line x1={180} y1={210} x2={220} y2={210} stroke="#111" strokeWidth="3" />
          <line x1={128} y1={210} x2={108} y2={205} stroke="#111" strokeWidth="2.5" />
          <line x1={272} y1={210} x2={292} y2={205} stroke="#111" strokeWidth="2.5" />
          {/* Lens glare */}
          <path d="M138 200 Q145 198 155 200" fill="none" stroke="white" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
          <path d="M230 200 Q237 198 247 200" fill="none" stroke="white" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
        </g>
      );
    case 'hat':
      return (
        <g>
          <ellipse cx={200} cy={128} rx={130} ry={15} fill="#4A4A4A" />
          <path d="M120 130 Q115 90 140 65 Q170 42 200 38 Q230 42 260 65 Q285 90 280 130 Z"
            fill="#5C5C5C" stroke="#444" strokeWidth="1.5" />
          <rect x={120} y={118} width={160} height={15} rx={3} fill="#E74C3C" />
          {/* Hat highlight */}
          <path d="M160 65 Q180 50 205 50" fill="none" stroke="#777" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case 'headband':
      return (
        <g>
          <path d="M105 175 Q110 155 130 145 Q160 132 200 130 Q240 132 270 145 Q290 155 295 175"
            fill="none" stroke="#E74C3C" strokeWidth="10" strokeLinecap="round" />
          <path d="M105 175 Q110 155 130 145 Q160 132 200 130 Q240 132 270 145 Q290 155 295 175"
            fill="none" stroke="#C0392B" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    default:
      return null;
  }
}
