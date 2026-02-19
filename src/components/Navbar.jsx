"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Colleges", path: "/colleges" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-10 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-20">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          <img src="/assets/logo.jpeg" className="w-20" alt="" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className="relative group font-medium"
              >
                <span
                  className={`transition ${
                    isActive
                      ? "text-indigo-600"
                      : "text-gray-700 group-hover:text-indigo-600"
                  }`}
                >
                  {link.name}
                </span>

                <span
                  className={`absolute left-0 -bottom-1 h-0.5 bg-indigo-600 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/colleges"
            className="px-5 py-2 rounded-full bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:scale-105 transition"
          >
            Explore
          </Link>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 120 }}
              className="fixed top-0 right-0 h-full w-72 
                         bg-linear-to-br from-indigo-600 via-purple-600 to-indigo-700 
                        text-white shadow-2xl p-6 backdrop-blur-xl"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">Menu</h2>
                <X onClick={() => setOpen(false)} className="cursor-pointer" />
              </div>

              <div className="flex flex-col space-y-6 py-6  mt-3 bg-red-200">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setOpen(false)}
                    className={`text-lg ${
                      pathname === link.path
                        ? "text-indigo-600"
                        : "text-gray-700 hover:text-indigo-600 "
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { usePathname } from "next/navigation";
// import { Menu, X } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const pathname = usePathname();

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Colleges", path: "/colleges" },
//     { name: "Blogs", path: "/blogs" },
//     { name: "About", path: "/about" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-6">

//         {/* Logo */}
//         <Link
//           href="/"
//           className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
//         >
//           CampusConnect
//         </Link>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex items-center space-x-8">
//           {navLinks.map((link) => {
//             const isActive = pathname === link.path;
//             return (
//               <Link
//                 key={link.name}
//                 href={link.path}
//                 className="relative group text-gray-700 font-medium"
//               >
//                 <span
//                   className={`transition duration-300 ${
//                     isActive ? "text-indigo-600" : "group-hover:text-indigo-600"
//                   }`}
//                 >
//                   {link.name}
//                 </span>

//                 {/* Animated Underline */}
//                 <span
//                   className={`absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full ${
//                     isActive && "w-full"
//                   }`}
//                 />
//               </Link>
//             );
//           })}
//         </nav>

//         {/* CTA Button */}
//         <div className="hidden md:block">
//           <Link
//             href="/colleges"
//             className="px-5 py-2 rounded-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-md hover:scale-105 transition-transform duration-300"
//           >
//             Explore
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-800"
//           onClick={() => setOpen(true)}
//         >
//           <Menu size={28} />
//         </button>
//       </div>

//       {/* Mobile Slide Drawer */}
//       <AnimatePresence>
//         {open && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setOpen(false)}
//               className="fixed inset-0 bg-black/40 backdrop-blur-sm"
//             />

//             {/* Drawer */}
//             <motion.div
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "spring", stiffness: 120 }}
//               className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl p-6"
//             >
//               <div className="flex justify-between items-center mb-8">
//                 <h2 className="text-xl font-bold">Menu</h2>
//                 <X
//                   className="cursor-pointer"
//                   onClick={() => setOpen(false)}
//                 />
//               </div>

//               <div className="flex flex-col space-y-6">
//                 {navLinks.map((link) => (
//                   <Link
//                     key={link.name}
//                     href={link.path}
//                     onClick={() => setOpen(false)}
//                     className={`text-lg font-medium transition ${
//                       pathname === link.path
//                         ? "text-indigo-600"
//                         : "text-gray-700 hover:text-indigo-600"
//                     }`}
//                   >
//                     {link.name}
//                   </Link>
//                 ))}
//               </div>

//               {/* Mobile CTA */}
//               <div className="mt-10">
//                 <Link
//                   href="/colleges"
//                   onClick={() => setOpen(false)}
//                   className="block text-center py-3 rounded-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-md"
//                 >
//                   Explore Colleges
//                 </Link>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }
