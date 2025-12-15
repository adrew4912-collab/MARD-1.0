import { GridSize, MardColor, PixelGrid, ProcessingOptions } from '../types';
import { MARD_PALETTE } from '../constants';

// Calculate Euclidean distance between two colors
function colorDistance(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number) {
  return Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2));
}

// Convert Hex to RGB
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

// Pre-calculate palette RGBs for performance
const PALETTE_RGB = MARD_PALETTE.map(p => ({ ...p, rgb: hexToRgb(p.hex) }));

function findClosestColor(r: number, g: number, b: number): MardColor {
  let minDistance = Infinity;
  let closest = MARD_PALETTE[0];

  for (const p of PALETTE_RGB) {
    const dist = colorDistance(r, g, b, p.rgb.r, p.rgb.g, p.rgb.b);
    if (dist < minDistance) {
      minDistance = dist;
      closest = p;
    }
  }
  return closest;
}

export const processImage = (
  file: File, 
  options: ProcessingOptions
): Promise<PixelGrid> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.src = url;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      
      if (!ctx) {
        reject(new Error("Cannot get canvas context"));
        return;
      }

      // 1. Resize logic
      const size = options.size;
      canvas.width = size;
      canvas.height = size;
      
      // Draw image to canvas (Nearest neighbor implies we sample grid centers, 
      // but smoothing=false helps browser downsampling slightly)
      ctx.imageSmoothingEnabled = false; 
      
      // Calculate aspect ratio safe draw
      // We want to cover or contain? For avatars/characters, 'contain' usually better to keep whole head
      // But user said "Focus on character", usually implies crop if aspect ratio is wild.
      // Let's do scale-to-fit-center to ensure no distortion.
      const scale = Math.min(size / img.width, size / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      const x = (size - w) / 2;
      const y = (size - h) / 2;
      
      ctx.fillStyle = '#FFFFFF'; // Default background
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, x, y, w, h);
      
      const imgData = ctx.getImageData(0, 0, size, size);
      const pixels = imgData.data;
      const gridColors: (MardColor | null)[] = [];

      // 2. Adjustments (Contrast/Brightness/Saturation)
      // Doing this simply on pixel data before mapping
      const contrastFactor = (259 * (options.contrast + 255)) / (255 * (259 - options.contrast));

      for (let i = 0; i < pixels.length; i += 4) {
        let r = pixels[i];
        let g = pixels[i + 1];
        let b = pixels[i + 2];
        const a = pixels[i + 3];

        // Skip transparent
        if (a < 128) {
           // If background is purely transparent, we might map to white or null.
           // User asked for "Solid or light background". Let's map transparent to null (canvas background)
           // But for the grid logic, let's map to White if it's strictly transparent, or handle as null.
           // To be safe for "perler", usually we want to fill the board. Let's map to White (H1).
           r = 255; g = 255; b = 255;
        }

        // Apply Brightness
        r += options.brightness;
        g += options.brightness;
        b += options.brightness;

        // Apply Contrast
        r = contrastFactor * (r - 128) + 128;
        g = contrastFactor * (g - 128) + 128;
        b = contrastFactor * (b - 128) + 128;

        // Clamp
        r = Math.max(0, Math.min(255, r));
        g = Math.max(0, Math.min(255, g));
        b = Math.max(0, Math.min(255, b));

        // 3. Map to MARD Palette
        const closest = findClosestColor(r, g, b);
        gridColors.push(closest);
      }
      
      URL.revokeObjectURL(url);
      resolve({
        width: size,
        height: size,
        pixels: gridColors
      });
    };
    
    img.onerror = reject;
  });
};

export const generateExportImage = (grid: PixelGrid, beadSizePx: number = 32): string => {
  const canvas = document.createElement('canvas');
  const cols = grid.width;
  const rows = grid.height;
  
  // Layout config
  const margin = 40;
  const gridWidth = cols * beadSizePx;
  const gridHeight = rows * beadSizePx;
  const legendWidth = 300;
  
  canvas.width = gridWidth + legendWidth + (margin * 3);
  canvas.height = Math.max(gridHeight + (margin * 2), 800); // Minimum height for legend
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  
  // Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw Grid
  const gridStartX = margin;
  const gridStartY = margin;
  
  ctx.translate(gridStartX, gridStartY);
  
  // 1. Draw Beads
  grid.pixels.forEach((color, idx) => {
    if (!color) return;
    
    const x = (idx % cols) * beadSizePx;
    const y = Math.floor(idx / cols) * beadSizePx;
    
    // Draw bead circle
    ctx.fillStyle = color.hex;
    ctx.beginPath();
    // Slightly smaller than full cell to show separation
    ctx.arc(x + beadSizePx/2, y + beadSizePx/2, (beadSizePx/2) - 1, 0, Math.PI * 2); 
    ctx.fill();
    
    // Draw ID text
    // Choose text color based on brightness
    const rgb = hexToRgb(color.hex);
    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    ctx.fillStyle = brightness > 128 ? '#000000' : '#FFFFFF';
    ctx.font = `bold ${Math.floor(beadSizePx * 0.35)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(color.id, x + beadSizePx/2, y + beadSizePx/2);
  });
  
  // 2. Draw Grid Lines
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  
  // Vertical
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath();
    ctx.moveTo(i * beadSizePx, 0);
    ctx.lineTo(i * beadSizePx, gridHeight);
    // Emphasize every 10 lines (major grid)
    ctx.lineWidth = i % 10 === 0 ? 2 : 1;
    ctx.strokeStyle = i % 10 === 0 ? '#94a3b8' : '#e2e8f0';
    ctx.stroke();
  }
  
  // Horizontal
  for (let i = 0; i <= rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * beadSizePx);
    ctx.lineTo(gridWidth, i * beadSizePx);
    // Emphasize every 10 lines
    ctx.lineWidth = i % 10 === 0 ? 2 : 1;
    ctx.strokeStyle = i % 10 === 0 ? '#94a3b8' : '#e2e8f0';
    ctx.stroke();
  }
  
  ctx.translate(-gridStartX, -gridStartY);
  
  // 3. Draw Legend
  const legendX = gridStartX + gridWidth + margin;
  let legendY = margin;
  
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'left';
  ctx.fillText("MARD Bead BOM", legendX, legendY + 20);
  legendY += 50;
  
  ctx.font = '16px Arial';
  ctx.fillText(`Size: ${grid.width}x${grid.height}`, legendX, legendY);
  legendY += 30;
  
  // Aggregate counts
  const counts: Record<string, { count: number, color: MardColor }> = {};
  grid.pixels.forEach(p => {
    if (p) {
      if (!counts[p.id]) counts[p.id] = { count: 0, color: p };
      counts[p.id].count++;
    }
  });
  
  // Sort by ID
  const sortedIds = Object.keys(counts).sort();
  
  // Draw list
  const rowHeight = 30;
  ctx.font = '14px "JetBrains Mono", monospace';
  
  sortedIds.forEach(id => {
    const item = counts[id];
    
    // Swatch
    ctx.fillStyle = item.color.hex;
    ctx.fillRect(legendX, legendY, 20, 20);
    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(legendX, legendY, 20, 20);
    
    // Text
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${id.padEnd(4)} x ${item.count}`, legendX + 30, legendY + 4);
    
    legendY += rowHeight;
  });
  
  return canvas.toDataURL('image/png');
};