import { whatsappLink } from '@/lib/content'

export default function WhatsAppButton({ number }: { number: string }) {
  return (
    <a
      href={whatsappLink(number, "Hi Rameen! I'd like to talk about a video project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="btn fixed bottom-6 right-6 z-50 h-[60px] w-[60px] bg-white shadow-[0_16px_34px_-10px_rgba(0,0,0,.8)]"
    >
      <span className="ring absolute inset-0 rounded-full border-2 border-white/60" aria-hidden="true" />
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z" />
      </svg>
    </a>
  )
}
