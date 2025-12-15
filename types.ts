export interface MardColor {
  id: string;      // The MARD code (e.g., "A1", "C2")
  hex: string;     // The Hex color
  name: string;    // Descriptive name (optional)
  group: string;   // Grouping on the chart (optional)
}

export interface PixelGrid {
  width: number;
  height: number;
  pixels: (MardColor | null)[]; // 1D array of colors, null represents transparent/background
}

export type GridSize = 32 | 40 | 48;

export interface ProcessingOptions {
  size: GridSize;
  brightness: number; // -100 to 100
  contrast: number;   // -100 to 100
  saturation: number; // -100 to 100
}