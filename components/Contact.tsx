import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";


export default function Contact() {

  return (

    <section
      className="
        py-24
        bg-gray-50
        dark:bg-gray-950
        transition-colors
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
        "
      >


        <div
          className="
            grid
            md:grid-cols-2
            gap-12
          "
        >


          {/* INFO */}

          <div>


            <h2
              className="
                text-4xl
                font-bold
                text-gray-900
                dark:text-gray-100
              "
            >
              Contact Us
            </h2>


            <p
              className="
                mt-5
                text-gray-600
                dark:text-gray-400
              "
            >
              Ready to improve your business with Odoo?
              Let's discuss your project.
            </p>



            <div className="mt-10 space-y-6">


              <div className="flex gap-4 items-center">


                <div
                  className="
                    w-12
                    h-12
                    rounded-xl
                    bg-[#714B67]
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Mail />
                </div>


                <p
                  className="
                    text-gray-700
                    dark:text-gray-400
                  "
                >
                  info@odooexperts.com
                </p>


              </div>




              <div className="flex gap-4 items-center">


                <div
                  className="
                    w-12
                    h-12
                    rounded-xl
                    bg-[#714B67]
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Phone />
                </div>


                <p
                  className="
                    text-gray-700
                    dark:text-gray-400
                  "
                >
                  +20 100 000 0000
                </p>


              </div>




              <div className="flex gap-4 items-center">


                <div
                  className="
                    w-12
                    h-12
                    rounded-xl
                    bg-[#714B67]
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <MapPin />
                </div>


                <p
                  className="
                    text-gray-700
                    dark:text-gray-400
                  "
                >
                  Egypt
                </p>


              </div>


            </div>


          </div>





          {/* FORM */}


          <div
            className="
              bg-white
              dark:bg-gray-900
              border
              border-gray-200
              dark:border-gray-800
              p-8
              rounded-2xl
            "
          >


            <input
              placeholder="Your Name"
              className="
                w-full
                mb-4
                p-4
                rounded-xl
                border
                border-gray-300
                dark:border-gray-700
                bg-white
                dark:bg-gray-800
                text-gray-900
                dark:text-gray-100
                placeholder-gray-400
                outline-none
              "
            />



            <input
              placeholder="Your Email"
              className="
                w-full
                mb-4
                p-4
                rounded-xl
                border
                border-gray-300
                dark:border-gray-700
                bg-white
                dark:bg-gray-800
                text-gray-900
                dark:text-gray-100
                placeholder-gray-400
                outline-none
              "
            />



            <textarea
              placeholder="Your Message"
              rows={5}
              className="
                w-full
                mb-4
                p-4
                rounded-xl
                border
                border-gray-300
                dark:border-gray-700
                bg-white
                dark:bg-gray-800
                text-gray-900
                dark:text-gray-100
                placeholder-gray-400
                outline-none
              "
            />



            <button
              className="
                w-full
                py-4
                rounded-xl
                bg-[#714B67]
                text-white
                hover:opacity-90
                transition-opacity
              "
            >
              Send Message
            </button>


          </div>


        </div>


      </div>


    </section>

  );

}