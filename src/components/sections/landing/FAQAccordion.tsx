"use client";

import { useMemo } from "react";
import Image from "next/image";
import { Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { Accordion } from "@base-ui/react/accordion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import FAQKinematicWrapper from "@/components/animations/FAQKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";

export interface FAQItem {
  id?: string;
  category?: string;
  question: string;
  answer: string | React.ReactNode;
}

export interface FAQAccordionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  cardTitle?: string;
  cardSubtitle?: string;
  whatsappHref?: string;
  items?: FAQItem[];
  defaultOpenId?: string;
  leftEngravingSrc?: string;
  rightEngravingSrc?: string;
  className?: string;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Sobre la experiencia previa y el llamado",
    question: "¿Puedo participar si nunca abrí mis Registros o no tengo experiencia previa?",
    answer:
      "**Totalmente.** Esta iniciación está diseñada paso a paso para quienes comienzan desde cero. **No necesitas conocimientos previos**: aprenderás el método, las oraciones y el protocolo de apertura y cierre desde sus bases.",
  },
  {
    id: "faq-2",
    category: "Sobre la experiencia previa y el llamado",
    question: "¿Necesito tener un don especial o saber canalizar?",
    answer:
      "**No.** La capacidad de percibir y conectar con tu alma es una **cualidad humana natural** que suele quedar adormecida por la rutina. Durante tres semanas trabajarás con herramientas prácticas para reconocer y confiar en tu propia percepción.",
  },
  {
    id: "faq-3",
    category: "Sobre la experiencia previa y el llamado",
    question: "Ya hice otros cursos o me inicié antes, ¿esta experiencia me sirve?",
    answer:
      "**Sí.** Muchas personas aprendieron la técnica pero dejaron su libreta cerrada por falta de estructura o sostén. Esta experiencia funciona como una **recalibración vivencial de 21 días** para reactivar tu canal y volver a confiar en lo que recibes.",
  },
  {
    id: "faq-4",
    category: "Sobre el método, la práctica y el discernimiento",
    question: "¿Qué voy a aprender durante estas tres semanas?",
    answer:
      "Aprenderás a **abrir y cerrar tus propios Registros Akáshicos** con protocolo claro, a formular preguntas que den claridad en tus decisiones, a registrar tus mensajes mediante escritura y a diseñar un **Mapa de Práctica Espiritual** sostenible.",
  },
  {
    id: "faq-5",
    category: "Sobre el método, la práctica y el discernimiento",
    question: "¿Voy a poder realizar mis propias lecturas al finalizar?",
    answer:
      "**Sí.** El propósito de este proceso es darte **autonomía real** para consultar tus Registros de forma personal cada vez que lo necesites e integrarlos en tu vida cotidiana.",
  },
  {
    id: "faq-6",
    category: "Sobre el método, la práctica y el discernimiento",
    question: "¿Qué pasa si me cuesta recibir información o dudo si lo estoy inventando?",
    answer:
      "Es una de las dudas más frecuentes al empezar. Por eso dedicamos un espacio central al **discernimiento perceptivo**: aprenderás a reconocer resistencias mentales y a **diferenciar el sobrepensamiento de la intuición genuina**.",
  },
  {
    id: "faq-7",
    category: "Formato, horarios y materiales",
    question:
      "¿Cuáles son las fechas y horarios de los encuentros en vivo? ¿Qué pasa si no puedo asistir a alguno?",
    answer:
      `Los encuentros son por Zoom los **${SCHEDULE_CONFIG.initiation.weekdayLiveDatesLabel}**, de **${SCHEDULE_CONFIG.initiation.scheduleLabel}**, completando 10 horas y 30 minutos en vivo. Si no puedes asistir en directo, **todas las clases quedan grabadas** en la plataforma dentro de las 24 horas siguientes.`,
  },
  {
    id: "faq-8",
    category: "Formato, horarios y materiales",
    question: "¿Cómo es el acompañamiento durante los 21 días?",
    answer:
      "Entre cada encuentro contarás con una **bitácora de ejercicios breves**, **meditaciones en audio** y el **espacio comunitario en Circle** para compartir experiencias y sostener el hábito a tu ritmo.",
  },
  {
    id: "faq-9",
    category: "Formato, horarios y materiales",
    question: "¿Qué materiales incluye la iniciación?",
    answer:
      "Incluye los **3 encuentros en vivo y sus grabaciones**, el manual **El ABC Akáshico (PDF)**, la **bitácora de 21 días**, **3 meditaciones guiadas en audio**, guía para tu altar personal, plantilla del **Mapa de Práctica Espiritual** y la **Masterclass Era de Acuario**.",
  },
  {
    id: "faq-10",
    category: "Formato, horarios y materiales",
    question: "¿Cómo accedo a Circle y qué voy a encontrar allí?",
    answer:
      "El acceso a Circle es **directo e inmediato** al confirmar tu inscripción. Ingresarás con el mismo correo de tu compra para explorar el espacio de bienvenida, el manual, las meditaciones preparatorias, los enlaces de Zoom y el grupo de WhatsApp de la edición.",
  },
  {
    id: "faq-11",
    category: "Formato, horarios y materiales",
    question: "¿Durante cuánto tiempo tengo acceso a los contenidos y grabaciones?",
    answer:
      "Si adquieres solo la Iniciación Akáshica, cuentas con **3 meses de acceso en Circle** para revisar las clases grabadas y descargar tus materiales. Con el **Pase Anual Alma Presente**, las grabaciones de la iniciación quedan disponibles **sin fecha de vencimiento** junto con tus 12 meses de comunidad activa.",
  },
  {
    id: "faq-12",
    category: "Continuidad, inscripción y condiciones",
    question:
      "¿Qué alternativas tengo si después quiero continuar en la membresía anual, o si prefiero sumarme a ambas desde hoy?",
    answer: (
      <div className="space-y-3">
        <p>
          La iniciación es una experiencia completa en sí misma. Si buscas un sostén continuo a lo largo del año, cuentas con dos caminos:
        </p>
        <ul className="list-disc pl-4 space-y-2">
          <li>
            <strong className="font-semibold text-text-primary">Si hoy compras solo la Iniciación ($150 USD):</strong> Al finalizar tu proceso, si deseas sumarte al <strong>Plan Anual de Alma Presente</strong>, cuentas con una <em>atención preferencial exclusiva para alumnos</em>. Solo escríbenos por WhatsApp o correo y nuestro equipo te comparte las condiciones vigentes.
          </li>
          <li>
            <strong className="font-semibold text-text-primary">Si prefieres resolver todo desde hoy:</strong> Al inscribirte directamente al <strong>Pase Anual Alma Presente ($324 USD)</strong>, esta Iniciación en Vivo te queda <strong>100% bonificada ($0 USD)</strong>, asegurando además tus 12 meses de acompañamiento mensual, meditaciones, cuadernos y círculos terapéuticos.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "faq-13",
    category: "Continuidad, inscripción y condiciones",
    question: "¿Qué medios de pago están disponibles?",
    answer:
      "Las inscripciones se gestionan de forma segura a través de nuestra plataforma en **Circle**. Al ingresar al enlace de pago verás automáticamente las **opciones disponibles en tu país** (tarjetas de crédito, débito y medios habilitados).",
  },
  {
    id: "faq-14",
    category: "Continuidad, inscripción y condiciones",
    question: "¿Existe política de reembolso o garantía?",
    answer:
      `Tu compra está respaldada por nuestra **garantía estándar de 7 días corridos** desde la transacción. Si necesitas asistencia o solicitar una revisión dentro de ese plazo, escríbenos directamente a **${siteConfig.contact.email}**.`,
  },
  {
    id: "faq-15",
    category: "Continuidad, inscripción y condiciones",
    question: "¿Qué hago si tengo dudas técnicas o inconvenientes con mi compra?",
    answer:
      `Si tienes alguna dificultad con el pago o tu acceso a Circle, escríbenos a **${siteConfig.contact.email}** o por WhatsApp al **${siteConfig.contact.phoneDisplay}** y te ayudaremos a la brevedad.`,
  },
];

export default function FAQAccordion({
  id = "faq",
  eyebrow = "Preguntas Frecuentes",
  title = "Antes de comenzar, despejemos tus dudas",
  subtitle = "Escríbenos directamente antes de tomar tu decisión. Te orientamos con gusto.",
  cardTitle = "¿Quieres saber si esta iniciación es para ti?",
  cardSubtitle = "Nuestro equipo te acompaña en tiempo real para resolver tus dudas y orientarte antes de tomar tu decisión.",
  whatsappHref = siteConfig.contact.whatsapp,
  items = DEFAULT_FAQS,
  defaultOpenId = "faq-1",
  leftEngravingSrc,
  rightEngravingSrc,
  className,
}: FAQAccordionProps) {
  const groups = useMemo(() => {
    const map = new Map<string, FAQItem[]>();
    for (const item of items) {
      const cat = item.category ?? "";
      if (!map.has(cat)) {
        map.set(cat, []);
      }
      map.get(cat)!.push(item);
    }
    return Array.from(map.entries()).map(([category, groupItems]) => ({
      category,
      items: groupItems,
    }));
  }, [items]);

  if (!items || items.length === 0) return null;

  const supportCard = (
    <div className="rounded-2xl border border-border-default bg-surface-secondary/80 p-6 sm:p-7 shadow-xs flex flex-col gap-5">
      <div>
        <h3 className="font-display italic text-xl sm:text-2xl text-text-primary leading-snug">
          {cardTitle}
        </h3>
        <p className="mt-1.5 font-body text-xs sm:text-[13px] text-text-secondary leading-relaxed font-light">
          {cardSubtitle}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {/* Canal 1: WhatsApp */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-surface-page border border-border-default hover:border-gold-500/70 hover:shadow-xs transition-all duration-200"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0 w-11 h-11">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-border-default/60 shadow-2xs bg-emerald-500 text-white flex items-center justify-center">
                <MessageCircle
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <span
                className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-surface-page shadow-xs"
                aria-label="Disponible en línea"
                title="Disponible en línea"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-sans font-semibold text-sm text-text-primary group-hover:text-gold-700 transition-colors">
                WhatsApp
              </span>
              <span className="font-body text-xs text-text-secondary leading-snug font-light truncate">
                ¿Tienes dudas? Escríbenos en tiempo real.
              </span>
            </div>
          </div>
          <div className="shrink-0 ml-2 w-8 h-8 rounded-full flex items-center justify-center text-gold-600 group-hover:bg-gold-500/10 group-hover:text-gold-700 transition-colors">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>

        {/* Canal 2: Correo electrónico */}
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-surface-page border border-border-default hover:border-gold-500/70 hover:shadow-xs transition-all duration-200"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-400/30 flex items-center justify-center text-gold-700 shrink-0 shadow-2xs group-hover:bg-gold-500/20 transition-colors">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-sans font-semibold text-sm text-text-primary group-hover:text-gold-700 transition-colors">
                Correo electrónico
              </span>
              <span className="font-body text-xs text-text-secondary leading-snug font-light truncate">
                {siteConfig.contact.email}
              </span>
            </div>
          </div>
          <div className="shrink-0 ml-2 w-8 h-8 rounded-full flex items-center justify-center text-gold-600 group-hover:bg-gold-500/10 group-hover:text-gold-700 transition-colors">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>
      </div>

      <div className="pt-2 border-t border-border-default/50 text-center">
        <span className="text-xs font-body text-text-secondary/80 font-light">
          Escríbenos y te responderemos en pocas horas.
        </span>
      </div>
    </div>
  );

  return (
    <FAQKinematicWrapper>
      <section
        id={id}
        aria-labelledby={`${id}-heading`}
        className={cn(
          "relative w-full bg-surface-page py-20 sm:py-24 lg:py-28 border-t border-border-default overflow-x-clip",
          className
        )}
      >
      {leftEngravingSrc && (
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute top-14 -left-10 lg:left-2 xl:left-6 w-40 lg:w-52 opacity-[0.30] contrast-125 brightness-90 z-0"
        >
          <Image
            src={leftEngravingSrc}
            alt=""
            width={400}
            height={400}
            className="w-full h-auto object-contain"
          />
        </div>
      )}
      {rightEngravingSrc && (
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute bottom-12 -right-8 lg:right-2 xl:right-6 w-44 lg:w-56 opacity-[0.30] contrast-125 brightness-90 z-0"
        >
          <Image
            src={rightEngravingSrc}
            alt=""
            width={420}
            height={420}
            className="w-full h-auto object-contain"
          />
        </div>
      )}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Columna Izquierda: Encabezado + Tarjeta de Soporte (en desktop sticky; en mobile la tarjeta baja debajo del acordeón) */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-28 lg:self-start">
            {eyebrow && (
              <span className="type-label text-gold-700 mb-3 block">
                {eyebrow}
              </span>
            )}
            <h2
              id={`${id}-heading`}
              className="type-h2 text-text-primary"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 type-lead text-text-secondary max-w-[46ch]">
                {subtitle}
              </p>
            )}

            {/* Tarjeta de Contacto Directo visible en columna izquierda solo en desktop */}
            <div className="hidden lg:block mt-8">{supportCard}</div>
          </div>

          {/* Columna Derecha: Acordeón Agrupado por Bloques y Comprimido */}
          <div className="lg:col-span-7 w-full">
            <Accordion.Root
              defaultValue={defaultOpenId ? [defaultOpenId] : undefined}
              className="flex flex-col gap-6 w-full"
            >
              {groups.map((group, gIndex) => (
                <div key={group.category || `group-${gIndex}`} className="flex flex-col gap-2.5">
                  {group.category && (
                    <div data-faq-group className="flex items-center gap-3 pt-2 pb-0.5 max-w-full">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-700/10 border border-gold-700/25 text-gold-700 text-[11px] font-sans font-semibold tracking-wider uppercase max-w-full [text-wrap:balance]">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-700 shrink-0" />
                        <span className="leading-snug">{group.category}</span>
                      </span>
                      <div className="hidden sm:block h-px bg-border-default/50 flex-1" />
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    {group.items.map((item, index) => {
                      const itemId = item.id ?? `${id}-item-${gIndex}-${index}`;

                      return (
                        <Accordion.Item
                          key={itemId}
                          value={itemId}
                          data-faq-item
                          className="group rounded-xl border border-border-default bg-surface-secondary/40 hover:bg-surface-secondary/70 data-open:bg-surface-secondary/85 data-open:border-gold-500/40 transition-colors duration-200 overflow-hidden"
                        >
                          <Accordion.Header className="w-full m-0 p-0">
                            <Accordion.Trigger className="w-full flex items-center justify-between px-4 sm:px-5 py-4 text-left cursor-pointer select-none gap-3 sm:gap-4 min-h-[52px]">
                              <span className="font-body font-semibold text-sm sm:text-[15px] text-text-primary leading-snug">
                                {item.question}
                              </span>

                              <span className="flex items-center justify-center shrink-0 w-6 h-6 text-gold-600 transition-transform duration-300 group-data-open:rotate-45">
                                <svg
                                  className="w-4 h-4"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  aria-hidden="true"
                                >
                                  <line x1="8" y1="2" x2="8" y2="14" stroke="currentColor" strokeWidth="1.75" />
                                  <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.75" />
                                </svg>
                              </span>
                            </Accordion.Trigger>
                          </Accordion.Header>

                          <Accordion.Panel className="grid grid-rows-[0fr] data-open:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                            <div className="overflow-hidden opacity-0 group-data-open:opacity-100 transition-opacity duration-300">
                              <div className="px-4 sm:px-5 pb-5 pt-1 type-body text-text-secondary max-w-[58ch]">
                                {typeof item.answer === "string" ? (
                                  <RichText
                                    text={item.answer}
                                    strongClassName="font-semibold text-plum-950"
                                  />
                                ) : (
                                  item.answer
                                )}
                              </div>
                            </div>
                          </Accordion.Panel>
                        </Accordion.Item>
                      );
                    })}
                  </div>
                </div>
              ))}
            </Accordion.Root>

            {/* Tarjeta de Contacto Directo debajo de las FAQs en mobile/tablet (< 1024px) */}
            <div className="lg:hidden mt-8">{supportCard}</div>
          </div>
        </div>
      </div>
    </section>
    </FAQKinematicWrapper>
  );
}
