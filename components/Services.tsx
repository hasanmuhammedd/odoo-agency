import {
  Code2,
  Settings,
  Database,
  RefreshCw,
  Headset,
  Workflow,
} from "lucide-react";


const services = [

  {
    title: "Odoo Development",
    description: "Custom Odoo modules built for your business.",
    icon: Code2,
  },

  {
    title: "Odoo Customization",
    description: "Modify Odoo workflows and applications.",
    icon: Settings,
  },

  {
    title: "API Integration",
    description: "Connect Odoo with external systems.",
    icon: Database,
  },

  {
    title: "Migration",
    description: "Upgrade Odoo versions safely.",
    icon: RefreshCw,
  },

  {
    title: "Technical Support",
    description: "Continuous ERP maintenance.",
    icon: Headset,
  },

  {
    title: "Automation",
    description: "Improve efficiency with automation.",
    icon: Workflow,
  },

];


export default function Services() {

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


        <h2
          className="
            text-4xl
            font-bold
            text-center
            text-gray-900
            dark:text-gray-100
          "
        >
          Our Odoo Services
        </h2>



        <div
          className="
            mt-14
            grid
            md:grid-cols-3
            gap-8
          "
        >


          {
            services.map((service) => {

              const Icon = service.icon;


              return (

                <div
                  key={service.title}
                  className="
                    bg-white
                    dark:bg-gray-900
                    p-8
                    rounded-2xl
                    border
                    border-gray-200
                    dark:border-gray-800
                    shadow-sm
                    hover:shadow-xl
                    transition-shadow
                  "
                >


                  <div
                    className="
                      w-14
                      h-14
                      rounded-xl
                      bg-[#714B67]
                      text-white
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Icon size={28} />

                  </div>



                  <h3
                    className="
                      mt-6
                      text-xl
                      font-bold
                      text-gray-900
                      dark:text-gray-100
                    "
                  >
                    {service.title}
                  </h3>



                  <p
                    className="
                      mt-4
                      text-gray-600
                      dark:text-gray-400
                    "
                  >
                    {service.description}
                  </p>


                </div>

              );

            })
          }


        </div>


      </div>


    </section>

  );

}