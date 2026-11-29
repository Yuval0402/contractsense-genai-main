"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does ContractSense protect my sensitive documents?",
    answer: "Sign-in is handled by Clerk. Contract records use Supabase row-level security and uploaded files are stored in a private Supabase bucket. Files remain in your account until you delete the contract. Review the security and data handling terms of your own Clerk, Supabase, and Google AI accounts before uploading sensitive material."
  },
  {
    question: "What types of contracts can ContractSense analyze?",
    answer: "The current workspace analyzes text-based PDF contracts up to 10 MB. Scanned PDFs without selectable text may not produce a usable review. Other file formats are not supported for analysis yet."
  },
  {
    question: "How accurate is the AI risk detection?",
    answer: "The app does not publish a measured accuracy benchmark. AI-generated clause labels and risk assessments can be incomplete or incorrect, so review the original contract and consult a qualified lawyer before making legal decisions."
  },
  {
    question: "Can I integrate ContractSense with my existing tools?",
    answer: "The current project is a self-hosted web app. It does not currently provide a public SDK, API, webhooks, or third-party integrations."
  },
  {
    question: "Does ContractSense provide legal advice?",
    answer: "No. The generated report is an informational aid for first-pass review. It is not legal advice and does not replace review by a qualified lawyer."
  },
  {
    question: "How does pricing work?",
    answer: "Subscriptions and billing are not configured in this project yet. The current app requires configured Clerk, Supabase, and Google AI services to run."
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: { 
  faq: typeof faqs[0]; 
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, []);

  return (
    <div className="border-b border-foreground/10">
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-start justify-between gap-4 text-left group"
      >
        <div className="flex items-start gap-4">
          <span className="font-mono text-sm text-muted-foreground pt-1">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-lg lg:text-xl font-medium group-hover:text-foreground/80 transition-colors">
            {faq.question}
          </h3>
        </div>
        <ChevronDown 
          className={`w-5 h-5 shrink-0 mt-1 text-muted-foreground transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div 
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ height: isOpen ? height : 0 }}
      >
        <div ref={contentRef} className="pb-6 pl-12">
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left: Header */}
          <div className="lg:col-span-4">
            <div 
              className={`lg:sticky lg:top-32 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-8 h-px bg-foreground/30" />
                FAQ
              </span>
              <h2 className="text-4xl lg:text-5xl font-display tracking-tight mb-6">
                Questions?
                <br />
                <span className="text-muted-foreground">Answers.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Everything you need to know about ContractSense. Can&apos;t find what you&apos;re looking for?
              </p>
              <a 
                href="https://github.com/Yuval0402/contractsense-genai-main/issues"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4"
              >
                Contact our team
                <span className="text-muted-foreground">→</span>
              </a>
            </div>
          </div>

          {/* Right: FAQ List */}
          <div className="lg:col-span-8">
            <div 
              className={`transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {faqs.map((faq, index) => (
                <FAQItem 
                  key={index}
                  faq={faq}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
