import React, { useMemo, useState } from 'react';
import { PixelGrid, MardColor } from '../types';
import { generateExportImage } from '../utils/imageProcessing';

interface BlueprintViewProps {
  grid: PixelGrid;
}

const BlueprintView: React.FC<BlueprintViewProps> = ({ grid }) => {
  const [showNumbers, setShowNumbers] = useState(false);

  // Calculate stats
  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;
    grid.pixels.forEach(p => {
      if (p) {
        counts[p.id] = (counts[p.id] || 0) + 1;
        total++;
      }
    });
    return { counts, total };
  }, [grid]);

  const handleDownload = () => {
    const dataUrl = generateExportImage(grid);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `mard-pattern-${grid.width}x${grid.height}.png`;
    link.click();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
      
      {/* Left Column: Visual */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden flex justify-center items-center relative">
            {/* The Grid Visualization */}
            <div 
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))`,
                    width: '100%',
                    maxWidth: '600px', // Constrain width
                    aspectRatio: '1/1',
                    gap: '1px',
                    backgroundColor: '#e2e8f0' // Grid line color
                }}
            >
                {grid.pixels.map((color, idx) => {
                    const isWhite = color?.id === 'H1' || color?.hex === '#FFFFFF';
                    return (
                        <div 
                            key={idx}
                            className="relative w-full h-full flex items-center justify-center"
                            style={{ 
                                backgroundColor: color?.hex || 'transparent',
                            }}
                            title={color ? `${color.name} (${color.id})` : 'Empty'}
                        >
                            {showNumbers && color && (
                                <span 
                                    className={`text-[8px] sm:text-[10px] font-bold leading-none select-none ${isWhite ? 'text-black' : 'text-white/90'}`}
                                    style={{ 
                                      textShadow: isWhite ? 'none' : '0px 1px 2px rgba(0,0,0,0.5)'
                                    }}
                                >
                                    {color.id}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>

        <div className="flex gap-4">
            <button 
                onClick={() => setShowNumbers(!showNumbers)}
                className="flex-1 bg-white border border-slate-300 text-slate-700 font-medium py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors"
            >
                {showNumbers ? 'Hide Numbers' : 'Show Numbers'}
            </button>
            <button 
                onClick={handleDownload}
                className="flex-1 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Construction Map
            </button>
        </div>
      </div>

      {/* Right Column: BOM (Bill of Materials) */}
      <div className="w-full lg:w-80 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Material List</h3>
            <p className="text-sm text-slate-500 mb-4">Total Beads: {stats.total}</p>
            
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {Object.entries(stats.counts)
                    .sort((a, b) => b[1] - a[1]) // Sort by count descending
                    .map(([id, count]) => {
                        const colorInfo = grid.pixels.find(p => p?.id === id);
                        if (!colorInfo) return null;
                        return (
                            <div key={id} className="flex items-center justify-between p-2 rounded hover:bg-slate-50">
                                <div className="flex items-center gap-3">
                                    <div 
                                        className="w-8 h-8 rounded-full border border-slate-200 shadow-sm" 
                                        style={{ backgroundColor: colorInfo.hex }}
                                    />
                                    <div>
                                        <div className="font-mono font-bold text-slate-900">{id}</div>
                                        <div className="text-xs text-slate-500 truncate max-w-[100px]">{colorInfo.name}</div>
                                    </div>
                                </div>
                                <span className="font-mono text-slate-600 font-semibold">{count}</span>
                            </div>
                        )
                    })
                }
            </div>
        </div>
      </div>

    </div>
  );
};

export default BlueprintView;