import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import BlueprintView from './components/BlueprintView';
import { processImage } from './utils/imageProcessing';
import { PixelGrid, GridSize, ProcessingOptions } from './types';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [grid, setGrid] = useState<PixelGrid | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Options state
  const [size, setSize] = useState<GridSize>(32);
  const [contrast, setContrast] = useState(10); // Slight boost default
  const [brightness, setBrightness] = useState(0);

  const handleProcess = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const options: ProcessingOptions = {
        size,
        contrast,
        brightness,
        saturation: 0
      };
      
      // Delay slightly to allow UI to show loading state
      setTimeout(async () => {
        const result = await processImage(file, options);
        setGrid(result);
        setIsProcessing(false);
      }, 100);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  // Auto-process when controls change if file exists
  useEffect(() => {
    if (file) {
      handleProcess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, contrast, brightness, file]);

  const reset = () => {
    setFile(null);
    setGrid(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4">
      
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">MARD Pixel Architect</h1>
        <p className="text-slate-600 max-w-lg mx-auto">
          Convert your photos into professional 32/40/48 pixel bead patterns compatible with the MARD 72-color system.
        </p>
      </header>

      {/* Main Workspace */}
      <main className="w-full max-w-6xl">
        
        {!file && (
          <div className="max-w-xl mx-auto">
             <FileUpload onFileSelect={setFile} />
             {/* Info Cards */}
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 text-center">
                    <div className="font-bold text-slate-800 mb-1">32x32</div>
                    <p className="text-xs text-slate-500">Iconic, simplified style. Best for keychains.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 text-center">
                    <div className="font-bold text-slate-800 mb-1">40x40</div>
                    <p className="text-xs text-slate-500">Balanced portrait mode. Focus on features.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 text-center">
                    <div className="font-bold text-slate-800 mb-1">48x48</div>
                    <p className="text-xs text-slate-500">Enhanced detail. Best for wall art.</p>
                </div>
             </div>
          </div>
        )}

        {file && (
          <div className="flex flex-col items-center animate-fade-in">
            {/* Control Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full max-w-4xl mb-8 flex flex-col md:flex-row gap-6 items-center justify-between sticky top-4 z-10">
               
               <div className="flex items-center gap-4">
                  <button onClick={reset} className="text-sm text-slate-500 hover:text-red-500 font-medium px-2">
                    ← New Image
                  </button>
                  <div className="h-8 w-px bg-slate-200"></div>
                  
                  {/* Size Toggle */}
                  <div className="flex bg-slate-100 p-1 rounded-lg">
                    {[32, 40, 48].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s as GridSize)}
                        className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${
                          size === s ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {s}x{s}
                      </button>
                    ))}
                  </div>
               </div>

               {/* Sliders */}
               <div className="flex items-center gap-6 flex-1 w-full md:w-auto">
                 <div className="flex flex-col w-full">
                    <label className="text-xs font-semibold text-slate-500 mb-1 flex justify-between">
                        <span>Contrast</span>
                        <span>{contrast}</span>
                    </label>
                    <input 
                      type="range" 
                      min="-50" max="50" 
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                 </div>
                 <div className="flex flex-col w-full">
                    <label className="text-xs font-semibold text-slate-500 mb-1 flex justify-between">
                        <span>Brightness</span>
                        <span>{brightness}</span>
                    </label>
                    <input 
                      type="range" 
                      min="-50" max="50" 
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                 </div>
               </div>
            </div>

            {/* Content */}
            {isProcessing ? (
                <div className="h-96 flex items-center justify-center text-slate-400">
                    <div className="flex flex-col items-center">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <span>Quantizing to MARD Palette...</span>
                    </div>
                </div>
            ) : (
                grid && <BlueprintView grid={grid} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;