// import React, { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";

// const App = () => {
//   const [num, setNum] = useState(12);
//   const [type, setType] = useState("linear");
//   const [gradient, setGradient] = useState([]);

//   const getHexaCode = () => {
//     const rgb = 255 * 255 * 255;
//     const random = Math.random() * rgb;
//     const int = Math.floor(random);
//     const hexColorCode = int.toString(16);
//     const colorHexCode = hexColorCode.padStart(6, "0");
//     return `#${colorHexCode}`;
//   };

//   const generateGradients = () => {
//     const colors = [];
//     const count = parseInt(num) || 0;
//     for (let i = 0; i < count; i++) {
//       const color1 = getHexaCode();
//       const color2 = getHexaCode();
//       const degree = Math.floor(Math.random() * 360);
//       const degreeStr = `${degree}deg`;
//       if (type === "linear") {
//         colors.push({
//           gradient: `linear-gradient(${degreeStr},${color1},${color2})`,
//           css: "background: linear-gradient(${degreeStr},${color1},${color2})",
//         });
//       } else {
//         colors.push({
//           gradient: `radial-gradient(circle,${color1},${color2})`,
//           css: "background: radial-gradient(circle,${color1},${color2})",
//         });
//       }
//     }
//     setGradient(colors);
//   };
//   const onCopy = (css) => {
//     navigator.clipboard.writeText(css);
//     toast.success("Gradient Copied Successfully !", { position: "top-center" , theme: 'dark'} );
//   };

//   useEffect(() => {
//     generateGradients();
//   }, [ type]);

//   return (
//     <div className="min-h-screen bg-white py-12">
//       <div className="w-9/12 mx-auto">
//         <div
//           className="flex justify-between p-6 rounded-xl"
//           style={{
//             background: getHexaCode(),
//           }}>
//           <h1 className=" text-2xl"> 🎨 Gradient Generator</h1>
//           <div className="text-xl"></div>
//           <div className="flex gap-4">
//             <input
//               className="bg-white border border-slate-500 rounded-lg w-25 p-2"
//               placeholder="12"
//               value={num}
//               onChange={(e) => Number(setNum(e.target.value))}
//             />
//             <select
//               className="border border-slate-300 bg-white rounded-lg w-25 p-2"
//               value={type}
//               onChange={(e) => setType(e.target.value)}>
//               <option value="linear">Linear </option>
//               <option value="radial">Radial </option>
//             </select>
//             <button
//               className="px-16 py-2 bg-rose-500 text-white rounded font-medium"
//               onClick={generateGradients}>
//               Generate
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-4 gap-4 mt-6">
//           {gradient.map((item, idx) => (
//             <div
//               key={idx}
//               className="h-45 rounded-xl relative"
//               style={{ background: item.gradient }}>
//               <button
//                 className="absolute text-[10px] text-white bg-black/45 bottom-3 right-3 py-0.2 px-1 cursor-pointer hover:bg-black hover:rounded-lg"
//                 onClick={() => onCopy(item.css)}>
//                 COPY
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default App;
//---------------------//

// --------------version 2 -------------//

// import React, { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css"; // Don't forget the CSS!

// const App = () => {
//   const [num, setNum] = useState(12);
//   const [type, setType] = useState("linear");
//   const [gradient, setGradient] = useState([]);

//   // Helper to get random color
//   const getHexaCode = () => {
//     return (
//       "#" +
//       Math.floor(Math.random() * 16777215)
//         .toString(16)
//         .padStart(6, "0")
//     );
//   };

//   const generateGradients = () => {
//     const colors = [];
//     const count = parseInt(num) || 0; // Ensure num is a number

//     for (let i = 0; i < count; i++) {
//       const color1 = getHexaCode();
//       const color2 = getHexaCode();
//       const degree = Math.floor(Math.random() * 360);

//       const gradVal =
//         type === "linear"
//           ? `linear-gradient(${degree}deg, ${color1}, ${color2})`
//           : `radial-gradient(circle, ${color1}, ${color2})`;

//       colors.push({
//         gradient: gradVal,
//         css: `background: ${gradVal};`, // Clean CSS for copying
//       });
//     }
//     setGradient(colors);
//   };

//   const onCopy = (css) => {
//     navigator.clipboard.writeText(css);
//     toast.success("Copied to clipboard!", {
//       theme: "dark",
//       position: "top-center",
//     });
//   };

//   // Run on first load and when settings change
//   useEffect(() => {
//     generateGradients();
//   }, [type]); // Removed 'num' from here so it doesn't refresh while typing

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 mb-5 font-sans">
//       <div className="w-10/12 lg:w-9/12 mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm">
//           <h1 className="text-3xl font-bold text-slate-800">
//             🎨 Magic Gradients
//           </h1>

//           <div className="flex flex-wrap gap-4 items-center">
//             <div className="flex flex-col">
//               <label className="text-xs font-bold text-slate-500 ml-1">
//                 COUNT
//               </label>
//               <input
//                 type="number"
//                 className="border border-slate-200 rounded-lg w-20 p-2 focus:ring-2 focus:ring-rose-500 outline-none mt-2"
//                 value={num}
//                 onChange={(e) => setNum(e.target.value)}
//               />
//             </div>

//             <div className="flex flex-col">
//               <label className="text-xs font-bold text-slate-500 ml-1">
//                 STYLE
//               </label>
//               <select
//                 className="border border-slate-200 rounded-lg p-2 mr-2 focus:ring-2 focus:ring-rose-500 outline-none mt-2"
//                 value={type}
//                 onChange={(e) => setType(e.target.value)}>
//                 <option value="linear">Linear</option>
//                 <option value="radial">Radial</option>
//               </select>
//             </div>

//             <button
//               className="mt-4 px-8 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg font-bold transition-all shadow-lg shadow-rose-200"
//               onClick={generateGradients}>
//               Generate New
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
//           {gradient.map((item, idx) => (
//             <div
//               key={idx}
//               className="group h-48 rounded-2xl relative shadow-md hover:scale-105 transition-transform duration-300 overflow-hidden"
//               style={{ background: item.gradient }}>
//               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//                 <button
//                   className="bg-white text-slate-900 font-bold py-2 px-4 rounded-full text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all"
//                   onClick={() => onCopy(item.css)}>
//                   Copy CSS
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <ToastContainer autoClose={2000} />
//     </div>
//   );
// };

// export default App;

// -------version 3----------------//
// import React, { useEffect, useState, useCallback, useMemo } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// /** * PROFESSIONAL TIP:
//  * Move logic that doesn't depend on React state outside the component
//  * or into a separate utils file.
//  */
// const generateHslColor = () => {
//   const hue = Math.floor(Math.random() * 360);
//   // Keep saturation and lightness in a "sweet spot" for vibrant, professional colors
//   return `hsl(${hue}, 70%, 60%)`;
// };

// const App = () => {
//   // State Management
//   const [num, setNum] = useState(12);
//   const [type, setType] = useState("linear");
//   const [gradients, setGradients] = useState([]);

//   /**
//    * 1. Solving the useEffect Warning with useCallback
//    * This memoizes the function so it doesn't cause unnecessary re-renders.
//    */
//   const generateGradients = useCallback(() => {
//     const newGradients = [];
//     const count = Math.max(0, parseInt(num) || 0);

//     for (let i = 0; i < count; i++) {
//       const color1 = generateHslColor();
//       const color2 = generateHslColor();
//       const degree = Math.floor(Math.random() * 360);

//       const value =
//         type === "linear"
//           ? `linear-gradient(${degree}deg, ${color1}, ${color2})`
//           : `radial-gradient(circle, ${color1}, ${color2})`;

//       newGradients.push({
//         id: crypto.randomUUID(), // Use unique IDs instead of index for keys
//         background: value,
//         cssCode: `background: ${value};`,
//       });
//     }
//     setGradients(newGradients);
//   }, [num, type]);

//   /**
//    * 2. Side Effect Management
//    * Now 'generateGradients' is a stable dependency.
//    */
//   useEffect(() => {
//     generateGradients();
//   }, [generateGradients]);

//   const handleCopy = (css) => {
//     if (!navigator.clipboard) return;
//     navigator.clipboard.writeText(css);
//     toast.success("CSS Copied!", {
//       theme: "dark",
//       position: "bottom-right",
//       hideProgressBar: true,
//     });
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-rose-100">
//       <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
//           <h1 className="text-2xl font-extrabold bg-linear-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
//             MagicGradients.io
//           </h1>

//           <div className="flex items-center gap-6">
//             <div className="flex flex-col">
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                 Quantity
//               </span>
//               <input
//                 type="number"
//                 min="1"
//                 max="100"
//                 value={num}
//                 onChange={(e) => setNum(e.target.value)}
//                 className="w-16 border-b-2 border-slate-200 focus:border-rose-500 outline-none transition-colors py-1 text-center font-semibold"
//               />
//             </div>

//             <div className="flex flex-col">
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                 Style
//               </span>
//               <select
//                 value={type}
//                 onChange={(e) => setType(e.target.value)}
//                 className="bg-transparent font-semibold py-1 outline-none cursor-pointer border-b-2 border-slate-200 focus:border-rose-500">
//                 <option value="linear">Linear</option>
//                 <option value="radial">Radial</option>
//               </select>
//             </div>

//             <button
//               onClick={generateGradients}
//               className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 active:scale-95 transition-all shadow-md">
//               Refresh
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto p-8">
//         {gradients.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//             {gradients.map((item) => (
//               <GradientCard key={item.id} item={item} onCopy={handleCopy} />
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-20 text-slate-400">
//             <p>No gradients found. Try increasing the quantity.</p>
//           </div>
//         )}
//       </main>

//       <ToastContainer />
//     </div>
//   );
// };

//
/**
 * 3. Component Extraction
 * Professional code breaks large components into smaller, reusable ones.
 */
// const GradientCard = ({ item, onCopy }) => (
//   <div className="group relative flex flex-col gap-3">
//     <div
//       className="h-56 w-full rounded-2xl shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1 relative overflow-hidden"
//       style={{ background: item.background }}>
//       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
//         <button
//           onClick={() => onCopy(item.cssCode)}
//           className="bg-white px-6 py-2 rounded-full text-sm font-bold shadow-xl hover:scale-110 transition-transform">
//           Copy CSS
//         </button>
//       </div>
//     </div>
//     <div className="px-2 flex justify-between items-center">
//       <span className="text-xs font-mono text-slate-400 truncate max-w-[80%] uppercase tracking-tighter">
//         {item.background}
//       </span>
//     </div>
//   </div>
// );

// export default App;

//----------VERSION - 4 ----------------//

import React, { useEffect, useState, useCallback, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as htmlToImage from "html-to-image";

/**
 * UTILITY: Professional HSL Color Generator
 * This ensures colors are always vibrant and never "muddy."
 */
const generateHslColor = () => {
  const hue = Math.floor(Math.random() * 360);
  // Saturation 75% and Lightness 60% are the "sweet spot" for UI design
  return `hsl(${hue}, 75%, 60%)`;
};

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradients, setGradients] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  /**
   * FIX 1: useCallback memoizes the function to prevent the
   * "exhaustive-deps" warning in useEffect.
   */
  const generateGradients = useCallback(() => {
    const newGradients = [];
    const count = Math.max(0, parseInt(num) || 0);

    for (let i = 0; i < count; i++) {
      const color1 = generateHslColor();
      const color2 = generateHslColor();
      const degree = Math.floor(Math.random() * 360);

      const value =
        type === "linear"
          ? `linear-gradient(${degree}deg, ${color1}, ${color2})`
          : `radial-gradient(circle, ${color1}, ${color2})`;

      newGradients.push({
        id: crypto.randomUUID(),
        background: value,
        cssCode: `background: ${value};`,
      });
    }
    setGradients(newGradients);
  }, [num, type]);

  /**
   * FIX 2: Stable dependency array.
   * The warning is gone because generateGradients is now memoized.
   */
  useEffect(() => {
    generateGradients();
  }, [generateGradients]);

  const handleCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("Copied to Clipboard!", {
      theme: isDarkMode ? "dark" : "light",
      position: "bottom-center",
    });
  };

  return (
    <div
      className={`${isDarkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"} min-h-screen transition-colors duration-300 font-sans`}>
      {/* HEADER COMPONENT */}
      <header
        className={`sticky top-0 z-20 backdrop-blur-md border-b ${isDarkMode ? "bg-slate-900/80 border-slate-700" : "bg-white/80 border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-black bg-gradient-to-r from-rose-500 to-indigo-500 bg-clip-text text-transparent">
            GRADIENT.PRO
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold opacity-50 ml-1">
                COUNT
              </label>
              <input
                type="number"
                className={`w-20 p-2 rounded-lg border outline-none focus:ring-2 focus:ring-rose-500 transition-all ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}
                value={num}
                onChange={(e) => setNum(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-bold opacity-50 ml-1">
                STYLE
              </label>
              <select
                className={`p-2 rounded-lg border outline-none cursor-pointer ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}
                value={type}
                onChange={(e) => setType(e.target.value)}>
                <option value="linear">Linear</option>
                <option value="radial">Radial</option>
              </select>
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 mt-4 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Toggle Dark Mode">
              {isDarkMode ? "☀️" : "🌙"}
            </button>

            <button
              onClick={generateGradients}
              className="mt-4 px-8 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold shadow-lg shadow-rose-500/30 transition-all active:scale-95">
              Generate
            </button>
          </div>
        </div>
      </header>

      {/* GRADIENT GRID */}
      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {gradients.map((grad) => (
            <GradientCard
              key={grad.id}
              grad={grad}
              onCopy={handleCopy}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>
      </main>

      <ToastContainer autoClose={2000} />
    </div>
  );
};

/**
 * COMPONENT: GradientCard
 * Separated for better performance and readability.
 */
const GradientCard = ({ grad, onCopy, isDarkMode }) => {
  const cardRef = useRef(null);

  // FIX 3: Implementation of PNG Export
  const downloadImage = () => {
    if (cardRef.current === null) return;

    htmlToImage
      .toPng(cardRef.current, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = `gradient-${grad.id.split("-")[0]}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        toast.error("Download failed!");
        console.error(err);
      });
  };

  return (
    <div className="flex flex-col gap-3 group">
      <div
        ref={cardRef}
        style={{ background: grad.background }}
        className="h-56 w-full rounded-3xl shadow-lg relative overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
        {/* Overlay Buttons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
          <button
            onClick={() => onCopy(grad.cssCode)}
            className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform">
            Copy CSS
          </button>
          <button
            onClick={downloadImage}
            className="bg-slate-900/80 text-white px-6 py-2 rounded-full font-bold text-sm border border-white/20 hover:scale-105 transition-transform">
            Download PNG
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <code
          className={`text-[10px] font-mono truncate max-w-[150px] ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
          {grad.background}
        </code>
      </div>
    </div>
  );
};

export default App;
