import { FaWhatsapp } from "react-icons/fa";

export default function ChatButton() {
  return (
    <a
      href="https://wa.me/91xxxxxxxxxx?text=Hi%20I%20want%20a%20free%20strategy%20call"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center">
        <FaWhatsapp size={28} />
      </div>
    </a>
  );
}