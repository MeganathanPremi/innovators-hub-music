import React from "react";
import Logo from "./Logo";
import Menu from "./Menu";

const NavbarContainer = () => {
  return (
    <header className="h-[70px] w-[100%] bg-blue-900 shadow-xl sticky top-[0px] z-10">
      <article className="flex w-[95%] m-auto items-center justify-between ">
        <Logo />
        <Menu />
      </article>
    </header>
  );
};

export default NavbarContainer;
