"use client";

import Link from "next/link";
import { useState } from "react";

import {
  Menu,
  X,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";


export default function Navbar() {

  const [open, setOpen] = useState(false);


  const links = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Services",
      href: "/services",
    },
    {
      name: "Portfolio",
      href: "/portfolio",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];


  return (

    <nav
      className="
        fixed
        top-0
        w-full
        z-50
        bg-white/80
        dark:bg-gray-900/80
        backdrop-blur
        border-b
        border-gray-200
        dark:border-gray-800
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          items-center
          justify-between
        "
      >


        <Link
          href="/"
          className="
            text-2xl
            font-bold
            text-[#714B67]
          "
        >
          Odoo Experts
        </Link>



        <div
          className="
            hidden
            md:flex
            items-center
            gap-8
          "
        >

          {
            links.map((link)=>(

              <Link
                key={link.name}
                href={link.href}
                className="
                  text-gray-700
                  dark:text-gray-200
                  hover:text-[#714B67]
                  transition
                "
              >
                {link.name}
              </Link>

            ))
          }


          <ThemeToggle />

        </div>




        <div
          className="
            flex
            items-center
            gap-3
            md:hidden
          "
        >

          <ThemeToggle />


          <button
            onClick={() => setOpen(!open)}
            className="
              text-gray-700
              dark:text-white
            "
          >

            {
              open
              ?
              <X size={26}/>
              :
              <Menu size={26}/>
            }

          </button>


        </div>


      </div>




      {
        open && (

          <div
            className="
              md:hidden
              px-6
              py-5
              space-y-4
              bg-white
              dark:bg-gray-900
            "
          >

            {
              links.map((link)=>(

                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    block
                    text-gray-700
                    dark:text-gray-200
                  "
                >
                  {link.name}
                </Link>

              ))
            }


          </div>

        )
      }


    </nav>

  );
}