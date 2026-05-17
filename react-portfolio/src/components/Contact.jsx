import { FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-indigo-400 mb-16">
          Contact
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-slate-800 p-10 rounded-3xl">
            <FaEnvelope className="text-4xl mx-auto mb-5 text-indigo-400" />

            <h3 className="text-2xl font-bold mb-4">
              Email
            </h3>

            <p className="text-gray-300">
              parkavisundar451@gmail.com
            </p>
          </div>

          <div className="bg-slate-800 p-10 rounded-3xl">
            <FaPhone className="text-4xl mx-auto mb-5 text-indigo-400" />

            <h3 className="text-2xl font-bold mb-4">
              Phone
            </h3>

            <p className="text-gray-300">
              +91 9791369916
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
