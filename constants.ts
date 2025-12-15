import { MardColor } from './types';

// A robust approximation of a 72-color bead system (like Artkal S/Midi or Perler 72 sets)
// mapped to logical MARD-style IDs based on the user's chart visualization.
export const MARD_PALETTE: MardColor[] = [
  // Group 1: Greys/Blacks
  { id: 'H1', hex: '#FFFFFF', name: 'White', group: '1' },
  { id: 'H2', hex: '#E0E0E0', name: 'Light Grey', group: '1' },
  { id: 'H3', hex: '#A9A9A9', name: 'Grey', group: '1' },
  { id: 'H4', hex: '#808080', name: 'Dark Grey', group: '1' },
  { id: 'H5', hex: '#4F4F4F', name: 'Charcoal', group: '1' },
  { id: 'H7', hex: '#000000', name: 'Black', group: '1' },

  // Group 2: Purples/Pinks
  { id: 'D19', hex: '#E1BEE7', name: 'Pale Purple', group: '2' },
  { id: 'D18', hex: '#BA68C8', name: 'Orchid', group: '2' },
  { id: 'D21', hex: '#9C27B0', name: 'Purple', group: '2' },
  { id: 'D13', hex: '#7B1FA2', name: 'Dark Purple', group: '2' },
  { id: 'E3', hex: '#F48FB1', name: 'Pink', group: '2' },
  { id: 'E7', hex: '#D81B60', name: 'Rose', group: '2' },
  { id: 'F8', hex: '#880E4F', name: 'Burgundy', group: '2' },

  // Group 3: Greens (Lime/Light)
  { id: 'B18', hex: '#DCEDC8', name: 'Pale Lime', group: '3' },
  { id: 'B10', hex: '#AED581', name: 'Light Green', group: '3' },
  { id: 'B19', hex: '#8BC34A', name: 'Lime', group: '3' },
  { id: 'B7', hex: '#689F38', name: 'Olive', group: '3' },
  { id: 'C16', hex: '#00695C', name: 'Teal Dark', group: '3' },

  // Group 4: Reds/Oranges
  { id: 'E11', hex: '#FFCCBC', name: 'Peach', group: '4' },
  { id: 'F14', hex: '#FFAB91', name: 'Salmon', group: '4' },
  { id: 'F9', hex: '#FF7043', name: 'Coral', group: '4' },
  { id: 'F12', hex: '#FF5722', name: 'Orange Red', group: '4' },
  { id: 'F4', hex: '#E64A19', name: 'Rust', group: '4' },
  { id: 'F6', hex: '#D32F2F', name: 'Red', group: '4' },
  { id: 'F7', hex: '#B71C1C', name: 'Dark Red', group: '4' },

  // Group 5: Yellows
  { id: 'A15', hex: '#FFF9C4', name: 'Cream', group: '5' },
  { id: 'A5', hex: '#FFF59D', name: 'Pale Yellow', group: '5' },
  { id: 'A8', hex: '#FFF176', name: 'Yellow', group: '5' },
  { id: 'A12', hex: '#FFD54F', name: 'Goldenrod', group: '5' },
  { id: 'A9', hex: '#FFC107', name: 'Amber', group: '5' },
  { id: 'G6', hex: '#FFCA28', name: 'Honey', group: '5' },
  { id: 'B4', hex: '#CDDC39', name: 'Lime Yellow', group: '5' },

  // Group A/Blue Greens
  { id: 'B10', hex: '#B2DFDB', name: 'Aqua Light', group: 'A' },
  { id: 'C4', hex: '#80CBC4', name: 'Aqua', group: 'A' },
  { id: 'C10', hex: '#4DB6AC', name: 'Teal Light', group: 'A' },
  { id: 'C11', hex: '#26A69A', name: 'Teal', group: 'A' },
  { id: 'B12', hex: '#009688', name: 'Dark Teal', group: 'A' },
  { id: 'C8', hex: '#00897B', name: 'Sea Green', group: 'A' },
  { id: 'C9', hex: '#00796B', name: 'Deep Sea', group: 'A' },

  // Group B/Blues
  { id: 'C2', hex: '#E1F5FE', name: 'Azure Mist', group: 'B' },
  { id: 'C6', hex: '#B3E5FC', name: 'Sky Blue', group: 'B' },
  { id: 'C7', hex: '#81D4FA', name: 'Light Blue', group: 'B' },
  { id: 'D3', hex: '#29B6F6', name: 'Blue', group: 'B' },
  { id: 'C13', hex: '#0288D1', name: 'Ocean Blue', group: 'B' },
  { id: 'D17', hex: '#0277BD', name: 'Dark Blue', group: 'B' },
  { id: 'C16', hex: '#01579B', name: 'Navy', group: 'B' },

  // Group Earth/Skin Tones (Crucial for characters)
  { id: 'M1', hex: '#EFEBE9', name: 'Pale Skin', group: '6' },
  { id: 'M2', hex: '#D7CCC8', name: 'Light Skin', group: '6' },
  { id: 'M3', hex: '#BCAAA4', name: 'Tan', group: '6' },
  { id: 'G4', hex: '#8D6E63', name: 'Light Brown', group: '6' },
  { id: 'M13', hex: '#795548', name: 'Brown', group: '6' },
  { id: 'M14', hex: '#5D4037', name: 'Dark Brown', group: '6' },
  { id: 'M15', hex: '#3E2723', name: 'Espresso', group: '6' },

  // Supplemental Pastels & Brights
  { id: 'E12', hex: '#F8BBD0', name: 'Baby Pink', group: 'B2' },
  { id: 'E6', hex: '#F06292', name: 'Hot Pink', group: 'B2' },
  { id: 'E5', hex: '#EC407A', name: 'Dark Pink', group: 'B2' },
  { id: 'D5', hex: '#AB47BC', name: 'Violet', group: 'B2' },

  { id: 'P3', hex: '#C5E1A5', name: 'Light Olive', group: '7' },
  { id: 'P6', hex: '#558B2F', name: 'Forest Green', group: '7' },
  { id: 'P15', hex: '#33691E', name: 'Dark Forest', group: '7' },

  { id: 'A13', hex: '#FFE082', name: 'Wheat', group: '4' },
  { id: 'A10', hex: '#FFD740', name: 'Mustard', group: '4' },
  
  // High saturation accents
  { id: 'F15', hex: '#FF3D00', name: 'Bright Orange', group: '11' },
  { id: 'C20', hex: '#18FFFF', name: 'Cyan', group: '11' },
  { id: 'B21', hex: '#00E676', name: 'Neon Green', group: '11' },

  // Fillers to reach 72 distinct useful tones
  { id: 'H8', hex: '#F5F5F5', name: 'Off White', group: '6' },
  { id: 'H10', hex: '#CFD8DC', name: 'Cool Grey', group: '6' },
  { id: 'M10', hex: '#90A4AE', name: 'Slate', group: '6' },
  { id: 'M11', hex: '#607D8B', name: 'Blue Grey', group: '6' },
  
  { id: 'G1', hex: '#FFF3E0', name: 'Cream', group: 'E' },
  { id: 'G2', hex: '#FFE0B2', name: 'Apricot', group: 'E' },
  { id: 'G3', hex: '#FFCC80', name: 'Sand', group: 'E' },
  { id: 'G9', hex: '#FFA726', name: 'Orange', group: 'E' },
  
  { id: 'D9', hex: '#9575CD', name: 'Deep Lilac', group: 'B' },
  { id: 'D12', hex: '#7E57C2', name: 'Deep Purple', group: 'B' },
  
  { id: 'B3', hex: '#F0F4C3', name: 'Lime White', group: 'C' },
  { id: 'B5', hex: '#DCE775', name: 'Lime Green', group: 'C' },
  { id: 'B15', hex: '#9E9D24', name: 'Olive Drab', group: 'C' },
];

// Helper to get color by ID
export const getMardColor = (id: string) => MARD_PALETTE.find(c => c.id === id);