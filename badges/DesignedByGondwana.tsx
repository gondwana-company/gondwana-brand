export function DesignedByGondwana() {
  return (
    <a
      href="https://gondwanabilisim.com"
      target="_blank"
      rel="noopener noreferrer"
      title="Gondwana Bilişim"
      className="group relative flex flex-col items-center justify-center py-2.5 px-6 rounded-2xl bg-gradient-to-b from-white/90 via-white/70 to-[#FAF7F2]/80 dark:from-[#231B2B]/90 dark:via-[#1A1522]/90 dark:to-[#140F1B]/90 border border-[#D4AF37]/35 dark:border-[#D4AF37]/30 shadow-[0_4px_24px_-4px_rgba(61,21,75,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.6)] hover:shadow-[0_10px_35px_-5px_rgba(212,175,55,0.25)] dark:hover:shadow-[0_10px_35px_-5px_rgba(212,175,55,0.3)] hover:border-[#D4AF37]/70 dark:hover:border-[#D4AF37]/60 hover:-translate-y-0.5 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 dark:via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out pointer-events-none" />
      <div className="absolute top-0 inset-x-3 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent pointer-events-none" />

      <div className="w-[155px] md:w-[170px] flex flex-col items-center">
        <div className="w-full flex items-center justify-between gap-2 mb-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
          <span className="text-[8px] md:text-[8.5px] font-black uppercase tracking-[0.28em] bg-gradient-to-r from-[#6A4C93] via-[#B8860B] to-[#D4AF37] dark:from-[#FDE68A] dark:via-[#D4AF37] dark:to-[#FFF8D6] bg-clip-text text-transparent pl-[0.28em] whitespace-nowrap">
            DESIGNED BY
          </span>
          <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
        </div>
        <div className="w-full relative flex items-center justify-center">
          <img
            src="/gondwana-logo.png"
            alt="Gondwana Bilişim"
            className="w-full h-auto object-contain dark:hidden drop-shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:scale-[1.03]"
          />
          <img
            src="/gondwana-logo-dark.png"
            alt="Gondwana Bilişim"
            className="w-full h-auto object-contain hidden dark:block drop-shadow-[0_2px_8px_rgba(255,255,255,0.08)] transition-all duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    </a>
  );
}
