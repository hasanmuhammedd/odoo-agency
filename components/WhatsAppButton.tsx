import { MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const WhatsAppIcon: LucideIcon = MessageCircle;

export default function WhatsAppButton() {
  const Icon = WhatsAppIcon;

  return (
    <a
      href="https://wa.me/201000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        bg-green-500
        text-white
        w-14
        h-14
        rounded-full
        flex
        items-center
        justify-center
        shadow-lg
        hover:scale-110
        transition
      "
    >
      <Icon size={30} />
    </a>
  );
}