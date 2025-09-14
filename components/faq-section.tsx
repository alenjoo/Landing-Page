"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Users, Building2 } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "How does X-SevenAI work for my business?",
    answer: (
      <>
        X-SevenAI connects to your existing communication channels like WhatsApp, Facebook Messenger, and more.
        <br />
        <br />
        Customers can text, call, or message your business naturally, and our AI handles orders, bookings, and support automatically.
        <br />
        <br />
        You see everything in a simple dashboard — no technical setup required.
      </>
    ),
  },
  {
    question: "What types of businesses can use X-SevenAI?",
    answer: (
      <>
        We support 5 major business categories:
        <br />
        <br />
        <strong>• Restaurants & Food</strong> - Orders, reservations, menu questions
        <br />
        <strong>• Beauty & Personal Care</strong> - Appointment booking, service inquiries
        <br />
        <strong>• Automotive Services</strong> - Repair scheduling, quotes, progress updates
        <br />
        <strong>• Healthcare</strong> - Appointment booking, basic inquiries
        <br />
        <strong>• Local Services</strong> - Cleaning, tutoring, home repair, pet services
      </>
    ),
  },
  {
    question: "Do customers need to download an app?",
    answer: (
      <>
        No apps required!
        <br />
        <br />
        Customers use the messaging apps they already have — WhatsApp, Facebook Messenger, SMS, or even your website chat.
        <br />
        <br />
        They just text your business like they're messaging a friend.
      </>
    ),
  },
  {
    question: "How quickly can I get started?",
    answer: (
      <>
        Most businesses are up and running in <strong>under 15 minutes</strong>.
        <br />
        <br />
        We provide templates for your business type, connect to your communication channels, and you're ready to serve customers 24/7.
      </>
    ),
  },
  {
    question: "What happens if the AI can't handle a customer request?",
    answer: (
      <>
        Smart escalation to you!
        <br />
        <br />
        If the AI encounters something complex, it automatically notifies you and can transfer the conversation.
        <br />
        <br />
        You can also jump in anytime from your dashboard to take over conversations personally.
      </>
    ),
  },
  {
    question: "How much does it cost?",
    answer: (
      <>
        Plans start from <strong>€50/month</strong> for small businesses.
        <br />
        <br />
        Most businesses see ROI within the first month through increased orders, better customer service, and time savings.
        <br />
        <br />
        Free trial available — no credit card required.
      </>
    ),
  },
  {
    question: "Is my customer data secure?",
    answer: (
      <>
        Absolutely. We use <strong>enterprise-grade security</strong> with end-to-end encryption.
        <br />
        <br />
        Customer conversations are processed securely and never shared. We comply with GDPR and data protection regulations.
        <br />
        <br />
        Your business data stays private and secure.
      </>
    ),
  },
  {
    question: "Can I customize the AI for my business?",
    answer: (
      <>
        Yes! The AI learns your business specifics:
        <br />
        <br />
        <strong>• Menu items and pricing</strong>
        <br />
        <strong>• Service offerings and availability</strong>
        <br />
        <strong>• Business hours and policies</strong>
        <br />
        <strong>• Your brand voice and style</strong>
        <br />
        <br />
        It sounds like your business, not a generic chatbot.
      </>
    ),
  },
]

interface BusinessFAQSectionProps {
  onOpenInstall?: () => void
}

export default function BusinessFAQSection({ onOpenInstall }: BusinessFAQSectionProps) {
  const [openItem, setOpenItem] = useState<string>("")

  const handleQuestionHover = (value: string) => {
    setOpenItem(value)
  }

  const handleQuestionLeave = () => {
    // Optional: Keep item open or close after delay
    // setOpenItem("")
  }

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2
          className="text-center mb-12 md:mb-16 font-semibold"
          style={{
            backgroundImage: "linear-gradient(rgb(245, 245, 245), rgb(245, 245, 245) 29%, rgb(153, 153, 153))",
            color: "transparent",
            fontFamily: "GeistSans, sans-serif",
            fontSize: "clamp(32px, 6vw, 52px)",
            fontWeight: 600,
            letterSpacing: "clamp(-1.5px, -0.04em, -2.08px)",
            lineHeight: "1.15",
            textAlign: "center",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Questions Business Owners Ask
        </h2>

        <Accordion 
          type="single" 
          collapsible 
          className="w-full space-y-4"
          value={openItem}
          onValueChange={setOpenItem}
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-white/10 rounded-lg bg-white/5 overflow-hidden transition-all duration-200"
            >
              <AccordionTrigger 
                className="px-5 py-4 hover:no-underline"
                onMouseEnter={() => handleQuestionHover(`item-${index}`)}
                onMouseLeave={handleQuestionLeave}
              >
                <span
                  className="text-left font-medium text-white hover:text-white/90 transition-colors duration-200"
                  style={{
                    fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',
                    fontSize: "18px",
                  }}
                >
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-4 pt-0">
                <p
                  className="text-white/80"
                  style={{
                    fontFamily:
                      'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',
                    fontSize: "15px",
                    lineHeight: "1.5",
                  }}
                >
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Call to action */}
        <div className="mt-12 md:mt-16 text-center">
          <p
            className="text-white/80 mb-6"
            style={{
              fontFamily:
                'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',
              fontSize: "16px",
              lineHeight: "1.5",
            }}
          >
            Ready to transform your business communication? Try both views to see the difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => window.open('/user-view', '_blank')}
              className="bg-blue-500 hover:bg-blue-600 text-white font-mono text-sm font-semibold tracking-wider py-3 px-6 rounded-lg"
              style={{
                fontFamily:
                  'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',
                letterSpacing: "0.56px",
                height: "48px",
              }}
            >
              <Users className="mr-2 h-4 w-4 stroke-[2.5px]" />
              TRY AS CUSTOMER
            </Button>
            
            <Button
              onClick={() => window.open('/business-view', '_blank')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-mono text-sm font-semibold tracking-wider py-3 px-6 rounded-lg"
              style={{
                fontFamily:
                  'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',
                letterSpacing: "0.56px",
                height: "48px",
              }}
            >
              <Building2 className="mr-2 h-4 w-4 stroke-[2.5px]" />
              TRY AS BUSINESS
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}