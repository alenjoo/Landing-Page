"use client"

import { Button } from "@/components/ui/button"
import { Users, Building2, MessageCircle, BarChart3, ShoppingCart, Calendar } from "lucide-react"

interface UserBusinessComparisonProps {
  onOpenInstall?: () => void
}

export default function UserBusinessComparisonSection({ onOpenInstall }: UserBusinessComparisonProps) {
  const userFeatures = [
    {
      icon: MessageCircle,
      title: "Chat with any business instantly",
      description: "Just text like you're messaging a friend — no apps to download, no accounts to create.",
    },
    {
      icon: ShoppingCart,
      title: "Order food, book services, get support",
      description: "Make reservations, place orders, ask questions — all through simple conversation.",
    },
    {
      icon: Calendar,
      title: "Get instant responses 24/7",
      description: "AI handles your requests immediately, even when businesses are closed.",
    },
  ]

  const businessFeatures = [
    {
      icon: BarChart3,
      title: "See all customer conversations in one place",
      description: "Monitor orders, reservations, and support requests in real-time dashboard.",
    },
    {
      icon: Building2,
      title: "Automate repetitive customer service",
      description: "AI handles common questions, takes orders, and books appointments automatically.",
    },
    {
      icon: Users,
      title: "Never miss a customer again",
      description: "Capture every inquiry, even during busy hours or after closing time.",
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="mb-6 font-semibold"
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
            Simple for Everyone
          </h2>
          <p
            className="max-w-2xl mx-auto text-white/90 mb-8"
            style={{
              fontFamily: "GeistMono, monospace",
              fontSize: "clamp(18px, 3vw, 24px)",
              lineHeight: "1.4",
              textAlign: "center",
            }}
          >
            Customers get convenience. Businesses get automation. Everyone wins.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
          
          {/* User Side */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <h3
                  className="text-white font-semibold"
                  style={{
                    fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',
                    fontSize: "24px",
                    lineHeight: "1.3",
                    letterSpacing: "-0.01em",
                  }}
                >
                  For Customers
                </h3>
              </div>
              <p
                className="text-white/80 mb-6"
                style={{
                  fontFamily: "GeistMono, monospace",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Connect with any business through simple conversation
              </p>
            </div>

            <div className="space-y-4">
              {userFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <feature.icon className="w-5 h-5 text-blue-400" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h4
                        className="text-white font-medium mb-2"
                        style={{
                          fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',
                          fontSize: "16px",
                          lineHeight: "1.3",
                        }}
                      >
                        {feature.title}
                      </h4>
                      <p
                        className="text-white/70"
                        style={{
                          fontFamily: "GeistMono, monospace",
                          fontSize: "14px",
                          lineHeight: "1.4",
                        }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button
                onClick={() => window.open('/user-view', '_blank')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-mono text-sm font-semibold tracking-wider py-3 px-6 rounded-lg w-full lg:w-auto"
                style={{
                  fontFamily: "GeistMono, monospace",
                  letterSpacing: "0.56px",
                  height: "48px",
                }}
              >
                <Users className="mr-2 h-4 w-4 stroke-[2.5px]" />
                TRY USER VIEW
              </Button>
            </div>
          </div>

          {/* Business Side */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <h3
                  className="text-white font-semibold"
                  style={{
                    fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',
                    fontSize: "24px",
                    lineHeight: "1.3",
                    letterSpacing: "-0.01em",
                  }}
                >
                  For Businesses
                </h3>
              </div>
              <p
                className="text-white/80 mb-6"
                style={{
                  fontFamily: "GeistMono, monospace",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Automate customer service and never miss an opportunity
              </p>
            </div>

            <div className="space-y-4">
              {businessFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <feature.icon className="w-5 h-5 text-orange-400" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h4
                        className="text-white font-medium mb-2"
                        style={{
                          fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',
                          fontSize: "16px",
                          lineHeight: "1.3",
                        }}
                      >
                        {feature.title}
                      </h4>
                      <p
                        className="text-white/70"
                        style={{
                          fontFamily: "GeistMono, monospace",
                          fontSize: "14px",
                          lineHeight: "1.4",
                        }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button
                onClick={() => window.open('/business-view', '_blank')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-mono text-sm font-semibold tracking-wider py-3 px-6 rounded-lg w-full lg:w-auto"
                style={{
                  fontFamily: "GeistMono, monospace",
                  letterSpacing: "0.56px",
                  height: "48px",
                }}
              >
                <Building2 className="mr-2 h-4 w-4 stroke-[2.5px]" />
                TRY BUSINESS VIEW
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="text-center">
          <p
            className="text-white/80 mb-6 max-w-3xl mx-auto"
            style={{
              fontFamily: "GeistMono, monospace",
              fontSize: "16px",
              lineHeight: "1.5",
            }}
          >
            Experience both sides of the platform — see how simple communication transforms business interactions.
          </p>
        </div>
      </div>
    </section>
  )
}