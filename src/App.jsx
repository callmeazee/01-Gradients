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

import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Don't forget the CSS!

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradient, setGradient] = useState([]);

  // Helper to get random color
  const getHexaCode = () => {
    return (
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    );
  };

  const generateGradients = () => {
    const colors = [];
    const count = parseInt(num) || 0; // Ensure num is a number

    for (let i = 0; i < count; i++) {
      const color1 = getHexaCode();
      const color2 = getHexaCode();
      const degree = Math.floor(Math.random() * 360);

      const gradVal =
        type === "linear"
          ? `linear-gradient(${degree}deg, ${color1}, ${color2})`
          : `radial-gradient(circle, ${color1}, ${color2})`;

      colors.push({
        gradient: gradVal,
        css: `background: ${gradVal};`, // Clean CSS for copying
      });
    }
    setGradient(colors);
  };

  const onCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("Copied to clipboard!", { theme: "dark" });
  };

  // Run on first load and when settings change
  useEffect(() => {
    generateGradients();
  }, [type]); // Removed 'num' from here so it doesn't refresh while typing

  return (
    <div className="min-h-screen bg-slate-50 py-12 mb-5 font-sans">
      <div className="w-10/12 lg:w-9/12 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm">
          <h1 className="text-3xl font-bold text-slate-800">
            🎨 Magic Gradients
          </h1>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 ml-1">
                COUNT
              </label>
              <input
                type="number"
                className="border border-slate-200 rounded-lg w-20 p-2 focus:ring-2 focus:ring-rose-500 outline-none"
                value={num}
                onChange={(e) => setNum(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500 ml-1">
                STYLE
              </label>
              <select
                className="border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-rose-500 outline-none"
                value={type}
                onChange={(e) => setType(e.target.value)}>
                <option value="linear">Linear</option>
                <option value="radial">Radial</option>
              </select>
            </div>

            <button
              className="mt-4 px-8 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg font-bold transition-all shadow-lg shadow-rose-200"
              onClick={generateGradients}>
              Generate New
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {gradient.map((item, idx) => (
            <div
              key={idx}
              className="group h-48 rounded-2xl relative shadow-md hover:scale-105 transition-transform duration-300 overflow-hidden"
              style={{ background: item.gradient }}>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  className="bg-white text-slate-900 font-bold py-2 px-4 rounded-full text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all"
                  onClick={() => onCopy(item.css)}>
                  Copy CSS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer autoClose={2000} />
    </div>
  );
};

export default App;
