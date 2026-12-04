"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const faqItems = [
  {
    question: "Bagaimana proses kerja sama dengan PION DIGITAL?",
    answer:
      "Kami mulai dengan memahami tujuan bisnis, audiens, dan tantangan Anda. Setelah ruang lingkup dan prioritas disepakati, tim bergerak ke strategi, produksi, review, hingga peluncuran.",
  },
  {
    question: "Berapa lama proyek biasanya berlangsung?",
    answer:
      "Durasi bergantung pada ruang lingkup, kesiapan materi, dan kebutuhan tiap proyek. Kami menyepakati estimasi serta milestone sebelum pekerjaan dimulai, lalu memberi kabar jika ada perubahan.",
  },
  {
    question: "Layanan apa saja yang bisa dikerjakan bersama?",
    answer:
      "Kami mendukung website dan platform, SEO serta konten, Google Ads, creative design, e-commerce, dan growth strategy—secara terpisah atau dalam satu rencana digital yang terhubung.",
  },
  {
    question: "Bisakah PION DIGITAL melanjutkan website atau kampanye yang sudah berjalan?",
    answer:
      "Bisa. Kami dapat meninjau aset dan aktivitas yang sudah ada, menyepakati prioritas perbaikan, lalu berkolaborasi dengan tim internal Anda sesuai ruang lingkup yang dibutuhkan.",
  },
  {
    question: "Bagaimana cara mendapatkan estimasi biaya proyek?",
    answer:
      "Ceritakan tujuan, kendala, dan layanan yang dibutuhkan melalui halaman kontak. Setelah memahami ruang lingkupnya, kami akan membahas pendekatan dan estimasi yang sesuai.",
  },
];

export function HomeFaqList() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="flex flex-col gap-3">
      {faqItems.map((item, index) => {
        const isOpen = activeIndex === index;
        const triggerId = `home-faq-question-${index + 1}`;
        const answerId = `home-faq-answer-${index + 1}`;

        return (
          <article
            key={item.question}
            className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.015]"
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setActiveIndex(isOpen ? null : index)}
                className="flex min-h-[82px] w-full items-center justify-between gap-6 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#ed1c2e] sm:min-h-[96px] sm:px-7"
              >
                <span
                  className={`text-[clamp(1.1rem,2.2vw,1.8rem)] font-semibold leading-[1.12] tracking-[-0.045em] transition-colors ${
                    isOpen ? "text-white" : "text-white/65"
                  }`}
                >
                  {item.question}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={transition}
                  className="grid size-7 shrink-0 place-items-center text-[#ed1c2e]"
                >
                  <Plus size={22} strokeWidth={1.8} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={answerId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-5 pb-6 text-sm leading-6 text-white/60 sm:px-7 sm:pb-7 sm:text-base sm:leading-7">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
