"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Factory,
  Building2,
  Stethoscope,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";


const projects: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [

  {
    title: "E-Commerce Odoo System",
    description:
      "Complete online store integration with Odoo ERP.",
    icon: ShoppingCart,
  },

  {
    title: "Manufacturing ERP",
    description:
      "Production management, BoM and inventory automation.",
    icon: Factory,
  },

  {
    title: "Enterprise Solution",
    description:
      "Customized ERP workflows for large companies.",
    icon: Building2,
  },

  {
    title: "Healthcare Management",
    description:
      "Odoo solutions for healthcare business processes.",
    icon: Stethoscope,
  },

];


export default function Portfolio() {

  return (

    <section
      className="
        py-24
        bg-white
        dark:bg-gray-950
        transition-colors
      "
    >

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-16">


          <h2
            className="
              text-4xl
              font-bold
              text-gray-900
              dark:text-gray-100
            "
          >
            Our Projects
          </h2>


          <p
            className="
              mt-4
              text-gray-600
              dark:text-gray-400
            "
          >
            Successful Odoo implementations across different industries.
          </p>


        </div>




        <div
          className="
            grid
            md:grid-cols-4
            gap-8
          "
        >


          {
            projects.map((project, index) => {

              const Icon = project.icon;


              return (

                <motion.div

                  key={project.title}

                  initial={{
                    opacity: 0,
                    y: 50,
                  }}

                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}

                  viewport={{
                    once: true,
                  }}

                  className="
                    p-8
                    rounded-2xl
                    border
                    bg-gray-50
                    dark:bg-gray-900
                    border-gray-200
                    dark:border-gray-800
                    hover:bg-white
                    dark:hover:bg-gray-800
                    hover:shadow-xl
                    transition-colors
                  "

                >


                  <div
                    className="
                      w-14
                      h-14
                      bg-[#714B67]
                      text-white
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      mb-6
                    "
                  >

                    <Icon size={28}/>

                  </div>




                  <h3
                    className="
                      text-xl
                      font-bold
                      text-gray-900
                      dark:text-gray-100
                    "
                  >
                    {project.title}
                  </h3>




                  <p
                    className="
                      mt-4
                      text-gray-600
                      dark:text-gray-400
                    "
                  >
                    {project.description}
                  </p>



                </motion.div>

              );

            })
          }


        </div>


      </div>

    </section>

  );

}