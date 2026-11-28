import { MessageCircleIcon } from "lucide-react";
import { waLink } from "@/lib/site.mjs";

export default function WhatsAppButton({ label, text }) {
  return (
    <a href={waLink(text)} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-[#1fa855] px-5 font-bold text-white shadow-lg transition hover:bg-[#178a45]">
      <MessageCircleIcon className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sr-only sm:hidden">{label}</span>
    </a>
  );
}
