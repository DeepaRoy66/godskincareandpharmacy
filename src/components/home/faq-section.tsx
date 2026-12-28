import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export const faqItems: AccordionItem[] = [
  {
    question: "Do I need an appointment to visit GOD?",
    answer:
      "Not at all — walk in during store hours and browse, ask questions or hand over a prescription. If you would like a dedicated one-to-one skin consultation, booking ahead is best so a pharmacist can keep time aside for you. Consultations are free at all three branches.",
  },
  {
    question: "How do you make sure the products are authentic?",
    answer:
      "We source only through authorised distributors and check batch codes, manufacturing dates and seals when stock arrives. Every product is stored according to the brand's instructions and sold sealed. If anything ever looks off, bring it back with your receipt and we will make it right.",
  },
  {
    question: "I don't know which products suit my skin. Where do I start?",
    answer:
      "Start with a free consultation or send us a message on the contact page. We usually begin with three basics — a gentle cleanser, a moisturiser that suits your skin type and a broad-spectrum sunscreen — before adding an active such as niacinamide, salicylic acid or vitamin C. One new product at a time makes it much easier to tell what works.",
  },
  {
    question: "Can I order online and pick up in store?",
    answer:
      "Yes. Add what you need to your bag and send an order request with your preferred branch and whether you want pickup or home delivery. This is a request rather than an online payment — a pharmacist calls you to confirm stock, timing and payment, which you can settle by cash at the counter, eSewa or Khalti.",
  },
  {
    question: "Do you dispense prescription medicines?",
    answer:
      "We do. Bring a valid prescription from your doctor or dermatologist and our pharmacist will explain how to take or apply it, what to avoid while using it and what side effects to watch for. Prescription-only medicines are dispensed only against a valid prescription.",
  },
  {
    question: "Which areas do you deliver to?",
    answer:
      "We deliver within Janakpur, Bardibas and Kathmandu city limits, and nearby areas can often be arranged — just ask when we call to confirm. Delivery is free within city limits on orders above NPR 2,500; otherwise a small delivery charge is confirmed on the phone before dispatch.",
  },
];

export function FaqSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="eyebrow">Good to know</span>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[0.96] tracking-[-0.025em] text-forest">
                Questions, <span className="italic text-moss">answered.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/62">
                A few things people ask us most often at the counter. If your question is not here, we are one call or
                message away.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-8">
              <div className="rounded-[2rem] border border-forest/10 bg-cream/70 p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-forest text-cream">
                  <MessageCircle className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.8rem] leading-tight text-forest">Still unsure?</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/62">
                  Send us a message or call your nearest branch — a real person from our pharmacy team will reply.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link href="/contact" className="btn btn-primary btn-sm w-full">
                    Message the pharmacy
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <a href={siteConfig.phoneHref} className="btn btn-outline btn-sm w-full">
                    <Phone className="size-3.5" aria-hidden="true" />
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <Accordion items={faqItems} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
