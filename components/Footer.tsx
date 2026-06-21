import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";


export default function Footer() {

  return (

    <footer
      className="
        bg-gray-950
        text-gray-300
        border-t
        border-gray-800
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >


        <div
          className="
            grid
            md:grid-cols-4
            gap-10
          "
        >


          {/* BRAND */}

          <div>

            <h2
              className="
                text-2xl
                font-bold
                text-white
              "
            >
              Odoo Experts
            </h2>


            <p
              className="
                mt-4
                text-gray-400
                leading-relaxed
              "
            >
              Professional Odoo development,
              customization and ERP solutions
              to automate your business.
            </p>


          </div>




          {/* SERVICES */}

          <div>

            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Services
            </h3>


            <ul className="space-y-3 text-gray-400">

              <li>
                Odoo Development
              </li>

              <li>
                Odoo Customization
              </li>

              <li>
                ERP Integration
              </li>

              <li>
                Technical Support
              </li>

            </ul>


          </div>





          {/* COMPANY */}

          <div>

            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Company
            </h3>


            <ul className="space-y-3 text-gray-400">

              <li>
                About Us
              </li>

              <li>
                Projects
              </li>

              <li>
                Contact
              </li>

              <li>
                Privacy Policy
              </li>

            </ul>


          </div>





          {/* CONTACT */}

          <div>

            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Contact
            </h3>


            <div className="space-y-4">


              <div className="flex gap-3 items-center">

                <Mail
                  size={20}
                  className="text-[#714B67]"
                />

                <span>
                  info@odooexperts.com
                </span>

              </div>




              <div className="flex gap-3 items-center">

                <Phone
                  size={20}
                  className="text-[#714B67]"
                />

                <span>
                  +20 100 000 0000
                </span>

              </div>





              <div className="flex gap-3 items-center">

                <MapPin
                  size={20}
                  className="text-[#714B67]"
                />

                <span>
                  Egypt
                </span>

              </div>


            </div>


          </div>


        </div>




        {/* BOTTOM */}

        <div
          className="
            mt-12
            pt-6
            border-t
            border-gray-800
            text-center
            text-sm
            text-gray-500
          "
        >

          © {new Date().getFullYear()} Odoo Experts.
          All rights reserved.

        </div>


      </div>


    </footer>

  );

}