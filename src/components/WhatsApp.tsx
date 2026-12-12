import { whatsappLink } from "@/lib/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`inline-block h-[1em] w-[1em] shrink-0 ${className ?? ""}`}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.5h-.01a9.45 9.45 0 0 1-4.81-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.45-9.47 9.45m8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2 .53 3.96 1.52 5.69L.55 23.6l6.02-1.58a11.37 11.37 0 0 0 5.47 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.05" />
    </svg>
  );
}

/** Green WhatsApp button; `text` is the message typed in for the visitor. */
export function WhatsAppButton({
  text,
  label = "Chat on WhatsApp",
  className = "",
}: {
  text?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1FAF54] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(31,175,84,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#189748] active:translate-y-0 active:scale-[0.98] ${className}`}
    >
      <WhatsAppIcon className="text-[20px]" />
      <span>{label}</span>
    </a>
  );
}

/** Always-visible WhatsApp button in the corner. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Yantran on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-[0_10px_30px_rgba(31,175,84,0.4)] transition-transform duration-300 hover:scale-110 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="text-[30px]" />
    </a>
  );
}
