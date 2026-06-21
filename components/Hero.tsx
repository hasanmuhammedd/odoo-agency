"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="
      min-h-screen
      flex
      items-center
      bg-gradient-to-br
      from-white
      to-gray-100
      pt-20
    ">

      <div className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-2
        gap-12
        items-center
      ">


        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <h1 className="
            text-5xl
            md:text-6xl
            font-bold
            text-gray-900
            leading-tight
          ">
            Professional
            <span className="text-[#714B67]">
              {" "}Odoo
            </span>
            <br />
            ERP Solutions
          </h1>


          <p className="
            mt-6
            text-lg
            text-gray-600
            max-w-xl
          ">
            We develop custom Odoo solutions,
            automate business workflows and build
            ERP systems tailored to your company.
          </p>


          <div className="
            mt-8
            flex
            gap-4
            flex-wrap
          ">

            <Link
              href="/contact"
              className="
                bg-[#714B67]
                text-white
                px-8
                py-3
                rounded-xl
                font-semibold
                hover:opacity-90
                transition
              "
            >
              Get Started
            </Link>


            <Link
              href="/services"
              className="
                border
                border-[#714B67]
                text-[#714B67]
                px-8
                py-3
                rounded-xl
                font-semibold
                hover:bg-[#714B67]
                hover:text-white
                transition
              "
            >
              Our Services
            </Link>

          </div>


        </motion.div>



        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            flex
            justify-center
          "
        >

          <div className="
            w-80
            h-80
            rounded-3xl
            bg-[#714B67]
            flex
            items-center
            justify-center
            text-white
            text-center
            shadow-2xl
          ">

            <div>

              <h2 className="
                text-5xl
                font-bold
              ">
                Odoo
              </h2>

              <p className="mt-3">
                ERP Experts
              </p>

            </div>

          </div>

        </motion.div>


      </div>

    </section>
  );
}