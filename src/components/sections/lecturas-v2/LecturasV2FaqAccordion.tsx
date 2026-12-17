"use client";

import { Plus } from "lucide-react";
import { Accordion } from "@base-ui/react/accordion";
import type { FaqSectionContent } from "@/config/pages/lecturas-v2.config";

export interface LecturasV2FaqAccordionProps {
  readonly content: FaqSectionContent;
}

export default function LecturasV2FaqAccordion({
  content,
}: LecturasV2FaqAccordionProps) {
  if (content.items.length === 0) return null;

  const defaultOpenId = content.items[0]?.id;

  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="lecturas-v2-faq-heading"
      className="w-full bg-[#FFFFFF] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left sticky intro column */}
          <div
            data-v2-reveal
            className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <h2
              id="lecturas-v2-faq-heading"
              className="font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.7rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
            >
              {content.sectionTitle}
            </h2>

            <div
              className="mt-5 h-px w-12 bg-[#D4AF37]"
              aria-hidden="true"
            />

            <p className="mt-5 text-[15px] leading-[1.7] text-[#2D2D2D]/78 font-light max-w-[40ch]">
              {content.sectionSubtitle}
            </p>
          </div>

          {/* Right accordion list */}
          <div className="lg:col-span-8 w-full">
            <Accordion.Root
              defaultValue={defaultOpenId ? [defaultOpenId] : undefined}
              data-v2-stagger-group
              className="flex flex-col gap-3 w-full"
            >
              {content.items.map((item) => (
                <Accordion.Item
                  key={item.id}
                  value={item.id}
                  data-v2-stagger-item
                  className="group rounded-xl border border-[#E8E4DD] bg-[#FBF9F5]/75 hover:bg-[#FAF7F2] data-open:bg-[#FAF7F2] data-open:border-[#D4AF37]/50 transition-colors duration-200 overflow-hidden"
                >
                  <Accordion.Header className="w-full m-0 p-0">
                    <Accordion.Trigger className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer select-none min-h-[56px]">
                      <span className="font-body font-semibold text-sm sm:text-[15px] text-[#2D2D2D] leading-snug">
                        {item.question}
                      </span>

                      <span className="flex items-center justify-center shrink-0 w-7 h-7 rounded-full border border-[#E8E4DD] bg-[#FFFFFF] text-[#C26D53] transition-transform duration-300 group-data-open:rotate-45 group-data-open:border-[#C26D53]/40">
                        <Plus
                          className="w-4 h-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>

                  <Accordion.Panel className="grid grid-rows-[0fr] data-open:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                    <div className="overflow-hidden opacity-0 group-data-open:opacity-100 transition-opacity duration-300">
                      <p className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-[15px] leading-[1.75] text-[#2D2D2D]/80 font-light max-w-[62ch]">
                        {item.answer}
                      </p>
                    </div>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
