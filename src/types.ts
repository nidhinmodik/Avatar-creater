export type FaceShape = 'round' | 'oval' | 'square' | 'heart' | 'long';
export type HairStyle = 'short' | 'medium' | 'long' | 'curly' | 'buzz' | 'mohawk' | 'bald' | 'ponytail';
export type EyeStyle = 'normal' | 'round' | 'narrow' | 'wink' | 'closed' | 'surprised';
export type Accessory = 'none' | 'glasses' | 'sunglasses' | 'hat' | 'earrings' | 'headband';
export type MouthStyle = 'smile' | 'neutral' | 'open' | 'smirk' | 'sad';
export type NoseStyle = 'normal' | 'small' | 'wide' | 'pointed';

export interface AvatarConfig {
  faceShape: FaceShape;
  hairStyle: HairStyle;
  hairColor: string;
  eyeStyle: EyeStyle;
  eyeColor: string;
  accessory: Accessory;
  skinTone: string;
  mouthStyle: MouthStyle;
  noseStyle: NoseStyle;
  backgroundColor: string;
}

export const SKIN_TONES = [
  '#FFDBB4', '#EDB98A', '#D08B5B', '#AE5D29', '#694D3D', '#3B2219',
  '#FFE0BD', '#F1C27D', '#C68642', '#8D5524', '#5C3A1E', '#2C1608',
];

export const HAIR_COLORS = [
  '#090806', '#2C222B', '#3B3024', '#4E433F', '#504444', '#6A4E42',
  '#A7856A', '#B89778', '#DCD0BA', '#DEBC99', '#B55239', '#8D4A43',
  '#91672C', '#CB6820', '#E6CEA8', '#E5C8A8', '#A56B46', '#B7410E',
  '#5A3825', '#CC3333', '#6B238E', '#1E90FF', '#2E8B57', '#FF69B4',
];

export const EYE_COLORS = [
  '#634E34', '#2E536F', '#3D671D', '#1C7847', '#497665',
  '#1F75FE', '#8B4513', '#2F4F4F', '#556B2F', '#191970',
];

export const BG_COLORS = [
  '#F0F4FF', '#FFF0F0', '#F0FFF0', '#FFFFF0', '#FFF0FF',
  '#F0FFFF', '#FFE4E1', '#E6E6FA', '#F5F5DC', '#FFF8DC',
  '#E0F7FA', '#F3E5F5', '#FBE9E7', '#E8F5E9', '#FFFDE7',
  '#FCE4EC',
];

export const defaultConfig: AvatarConfig = {
  faceShape: 'round',
  hairStyle: 'medium',
  hairColor: '#3B3024',
  eyeStyle: 'normal',
  eyeColor: '#634E34',
  accessory: 'none',
  skinTone: '#FFDBB4',
  mouthStyle: 'smile',
  noseStyle: 'normal',
  backgroundColor: '#E0F7FA',
};
