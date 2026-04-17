import { useState } from "react";

export default function ContactForm({ setSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    business: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // show success message
    setSuccess(true);

    // reset form
    setForm({
      name: "",
      email: "",
      business: "",
      service: "",
      message: "",
    });

    // hide success after 3 sec
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 p-8 rounded-2xl border border-pink-500/20 space-y-6"
    >
      <h2 className="text-2xl font-semibold text-pink-400 mb-4">
        Get Your Free Marketing Audit
      </h2>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your Name"
        className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:border-pink-500 outline-none"
        required
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email Address"
        className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:border-purple-500 outline-none"
        required
      />

      <input
        name="business"
        value={form.business}
        onChange={handleChange}
        placeholder="Business / Website"
        className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:border-pink-500 outline-none"
      />

      <select
        name="service"
        value={form.service}
        onChange={handleChange}
        className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white"
      >
        <option value="">Select Service</option>
        <option>SEO</option>
        <option>Paid Ads</option>
        <option>Social Media</option>
        <option>Content Marketing</option>
        <option>Full Marketing</option>
      </select>

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        rows="4"
        placeholder="Tell us about your goals..."
        className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:border-pink-500 outline-none"
      />

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-full font-semibold hover:scale-105 transition"
      >
        Request Free Audit
      </button>
    </form>
  );
}