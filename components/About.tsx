import {
  Code,
  Database,
  Rocket,
  Users,
} from "lucide-react";


const stats = [
  {
    number: "50+",
    label: "Odoo Projects",
    icon: Code,
  },
  {
    number: "5+",
    label: "Years Experience",
    icon: Database,
  },
  {
    number: "100%",
    label: "Client Satisfaction",
    icon: Users,
  },
  {
    number: "24/7",
    label: "Technical Support",
    icon: Rocket,
  },
];


export default function About() {

  return (

    <section
      className="
        py-24
        bg-gray-50
        dark:bg-gray-950
        transition-colors
      "
    >

      <div className="max-w-7xl mx-auto px-6">


        <div
          className="
            grid
            md:grid-cols-2
            gap-12
            items-center
          "
        >


          <div>

            <h2
              className="
                text-4xl
                font-bold
                text-gray-900
                dark:text-gray-100
              "
            >
              About Our Odoo Expertise
            </h2>


            <p
              className="
                mt-6
                text-gray-600
                dark:text-gray-400
                leading-relaxed
              "
            >
              We specialize in Odoo ERP development,
              customization, integrations and business
              automation. Our goal is to build reliable
              solutions that improve efficiency and help
              companies scale.
            </p>


            <p
              className="
                mt-4
                text-gray-600
                dark:text-gray-400
                leading-relaxed
              "
            >
              From custom modules to complete ERP
              implementations, we deliver solutions
              tailored to each business need.
            </p>


          </div>




          <div
            className="
              grid
              grid-cols-2
              gap-6
            "
          >

            {
              stats.map((item)=>{

                const Icon = item.icon;


                return (

                  <div
                    key={item.label}
                    className="
                      bg-white
                      dark:bg-gray-900
                      p-6
                      rounded-2xl
                      border
                      border-gray-200
                      dark:border-gray-800
                      shadow-sm
                    "
                  >

                    <Icon
                      size={32}
                      className="text-[#714B67]"
                    />


                    <h3
                      className="
                        text-3xl
                        font-bold
                        mt-4
                        text-gray-900
                        dark:text-gray-100
                      "
                    >
                      {item.number}
                    </h3>


                    <p
                      className="
                        mt-2
                        text-gray-600
                        dark:text-gray-400
                      "
                    >
                      {item.label}
                    </p>


                  </div>

                );

              })
            }


          </div>


        </div>


      </div>


    </section>

  );

}