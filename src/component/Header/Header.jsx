import React, { useContext, useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { MdSunny } from "react-icons/md";
import { GoMoon } from "react-icons/go";
import logo from "./../../assets/img/portpholio-white-logo.webp";
import darkLogo from "./../../assets/img/logo-black.webp"
import { RiMenu3Line } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";

function Header(props) {
  const theme = useContext(ThemeContext);
  console.log("theme", theme);
  const [openMenuBox, setOpenMenuBox] = useState(false);

  console.log("");

  const navLinks = [
    { title: "Home", link: "#" },
    { title: "About", link: "#" },
    { title: "Project", link: "#" },
    { title: "Tecnologi", link: "#" },
    { title: "Contact", link: "#" },
  ];

  // https://wp.aqlova.com/bfolio/home-dark/

  return (
    <header className="py-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex justify-between space-x-16 xl:space-x-20">
          <a href="" className="text-3xl">
            <img src={
              theme.theme === "light" ? darkLogo : logo
            } alt="logo-img" />
          </a>

          <nav>
            <ul className="hidden lg:flex justify-between space-x-7 xl:space-x-9">
              {navLinks.map((v, i) => (
                <li key={i}>
                  <a href={v.link}>{v.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex justify-between items-center space-x-6 xl:space-x-7">
          {/* <h1  className="text-white">janvi</h1> */}

          <a href="#" onClick={() => theme.toogleTheme(theme.theme)}>
            {theme.theme === "light" ? <GoMoon /> : <MdSunny />}
          </a>

          <a
            href="#"
            className="bg-black dark:bg-white text-white  dark:text-black px-4 py-2 rounded-2xl hidden lg:inline-block"
          >
            Click Me
          </a>

          <a
            href="#"
            className="text-2xl lg:hidden"
            onClick={() => setOpenMenuBox(true)}
          >
            <RiMenu3Line />
          </a>
        </div>
      </div>

       {/* drowr banavu and ene hight with aapvi and kya e close karvu ena mate close icon  */}

      <div className={`lg:hidden w-80 h-screen fixed top-0 right-0 bg-black transform ${
          openMenuBox ? "translate-x-0" : "translate-x-full"
        }`}>
        <a href="#" className="inline-block text-2xl bg-amber-500 font-bold" onClick={() => setOpenMenuBox(false)}>
         
          <IoCloseSharp />
        </a>

        {/* add drower menu box like home and button niche  */}

           <nav>
          <ul className="font-bold pt-4 mb-5 pl-3">
            {navLinks.map((v, i) => (
              <li key={i} className="pt-1">
                <a href={v.link}>{v.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#"
          className="bg-black dark:bg-white text-white  dark:text-black px-4 py-2 rounded-2xl mt-3"
        >
          Let's Talk
        </a>
      </div>

     
    </header>
  );
}

export default Header;

// starting firsh code

// import React, { useContext } from "react";
// import { MdSunny } from "react-icons/md";
// import { GoMoon } from "react-icons/go";
// import { ThemeContext } from "../../context/ThemeContext";

// function Header(props) {
//   const theme = useContext(ThemeContext);

//   return (
//    <div>

//     <a href="#" onClick={() => theme.toogleTheme(theme.theme)}>
//       {theme.theme === "light" ? <GoMoon /> : <MdSunny />}
//     </a>
//     <h1 className="bg-white text-black-700 dark:bg-black dark:text-white">headr</h1>
//    </div>
//   );
// }

// export default Header;

/// map apply valo code

// <header>
//   <div className="container mx-auto flex justify-center items-center space-x">
//     {/* <p className="text-4xl font-black">heloo</p>   */}

//     <div className="flex justify-center items-center space-x-4">
//       <a href="">
//         <img src={logo} alt="logo-img" />
//       </a>

//       <nav>
//         <ul>
//           {navLinks.map((v, i) => (
//             <li key={i}>
//               <a href={v.link}>{v.title}</a>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   </div>
// </header>
