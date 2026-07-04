import React, { useState } from "react"
import { IoMdClose, IoMdMenu } from "react-icons/io";

type Props = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const HamburgerButton = ({
  isOpen,
  setIsOpen,
}: Props) => {

  return (
    <button
      onClick={() => setIsOpen((!isOpen))}
      className="inline-flex items-center justify-center rounded-md p-2 text-slate-700
      hover:bg-slate-100 md:hidden"
      aria-label="Toggle navigation menu"
      aria-expanded={isOpen}
    >
      {isOpen ? <IoMdClose size={24} /> : <IoMdMenu size={24} />}
    </button>
  )
}
