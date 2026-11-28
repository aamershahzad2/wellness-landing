import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is a GLP-1 weight loss program?",
    a: "GLP-1 medications like semaglutide and tirzepatide mimic a natural hormone that regulates appetite and blood sugar. Our program pairs these medications with care from licensed clinicians, so you get a personalized dosing plan, regular check-ins and ongoing support throughout your journey.",
  },
  {
    q: "Do I need insurance?",
    a: "No. Our pricing is designed for people paying out of pocket, so you never have to deal with prior authorizations, denials or surprise bills. You'll know exactly what you pay before you start.",
  },
  {
    q: "What medications do you offer?",
    a: "We offer compounded semaglutide and tirzepatide for weight loss, along with treatments for strength, anti-aging, hair growth and mood. Your clinician will recommend the option that best fits your health history and goals.",
  },
  {
    q: "What is your pricing guarantee?",
    a: "Your monthly price stays the same no matter your dose. As your clinician adjusts your treatment over time, your price won't increase — no hidden fees, ever.",
  },
  {
    q: "What's included in my plan?",
    a: "Every plan includes your online consultation, prescription medication, all supplies needed for treatment, free 2-day shipping and unlimited messaging with your care team.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-gray-50 py-20 md:py-28">
      <div className="container max-w-4xl">
        <h2 className="mb-12 text-center text-4xl font-semibold tracking-tight md:text-5xl">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-3xl border-none bg-white px-6 py-4 shadow-[2px_4px_12px_rgba(0,0,0,0.08)] md:px-14 md:py-8"
            >
              <AccordionTrigger className="py-2 text-xl font-semibold hover:no-underline md:text-2xl">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pt-4 text-lg text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
