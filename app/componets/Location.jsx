export default function LocationSection() {
  return (
    <section className="py-20 mt-10 lg:px-30 px-5 bg-gray-50">
      <div className=" mx-auto">
        <h2 className="text-3xl lg:text-6xl font-bold text-gray-800 text-center mb-20">
          Visit Our Hospital
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Google Map */}
          <div className="w-full h-[520px] md:h-[460px]">
            <iframe
              title="Hospital Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1356.8112242151192!2d39.271016084066076!3d8.54473597641152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b1f002c5c4ad9%3A0x3bc86410de297664!2sAwash%20General%20Hospital!5e0!3m2!1sen!2set!4v1753588259768!5m2!1sen!2set"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl shadow"
            ></iframe>
          </div>

          {/* Address and Contact Info */}
          <div className="w-full  space-y-4 text-gray-700">
            <h3 className="text-xl font-semibold text-blue-700">Our Address</h3>
            <p>
              Awash General Hospital
              <br />
              Adama, Meberate Hayle Behind Dada Mole
            </p>

            <h4 className="text-lg font-semibold text-blue-700 mt-6">
              Contact Info
            </h4>
            <p>
              <strong>Phone:</strong> +251222127617
            </p>
            <p>
              <strong>Phone:</strong> 0912659092
            </p>
            <p>
              <strong>Email:</strong> contact@awashgeneralhospital.com
            </p>
            <p>
              <strong>Working Hours:</strong> Mon - Sun, 24/7 Emergency Service
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
