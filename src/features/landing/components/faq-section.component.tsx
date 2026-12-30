import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/components/ui/accordion";

import { FAQ } from "../constants/faq.constant";

export function FaqSection() {
  return (
    <section id="perguntas" className="page grid gap-8 py-14 md:py-20 lg:grid-cols-[19rem_1fr] lg:gap-10">
      <h2 data-reveal className="text-3xl tracking-tight md:text-5xl">Perguntas frequentes</h2>
      <Accordion type="multiple" className="grid content-start gap-1">
        {FAQ.map(({ question, answer }) => (
          <AccordionItem data-reveal key={question} value={question}>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
