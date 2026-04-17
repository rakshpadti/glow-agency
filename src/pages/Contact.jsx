import { useState } from "react";
import ContactForm from "../components/ContactForm";
import ChatButton from "../components/ChatButton";

export default function Contact() {
  const [success, setSuccess] = useState(false);

  return (
    <section className="py-24 px-6 bg-black relative">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Let’s Grow Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Brand
            </span>
          </h1>

          <p className="text-gray-400 mb-8">
            Fill out the form and we’ll get back with a custom growth strategy.
          </p>

          <div className="space-y-4 text-gray-400">
            <p>📧 hello@glowagency.com</p>
            <p>📍 India (Remote Worldwide)</p>
            <p>⏱ Response within 24 hours</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-4">

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="bg-green-500/10 border border-green-500 text-green-400 px-4 py-3 rounded-lg">
              ✅ Message sent successfully!
            </div>
          )}

          {/* FORM */}
          <ContactForm setSuccess={setSuccess} />

        </div>

      </div>

      <ChatButton />
    </section>
  );
}