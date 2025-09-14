import { Button } from "@/components/ui/button"
import { Users, Building2 } from "lucide-react"

const testimonials = [
  {
    name: "Maria Rodriguez",
    username: "@maria_restaurant",
    body: "X-SevenAI transformed our pizza place. Customers order through WhatsApp and we see everything in our dashboard. Revenue up 40% in just 2 months.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    business: "Pizza Corner",
    category: "Restaurant"
  },
  {
    name: "James Chen",
    username: "@james_salon",
    body: "Never miss appointments anymore. Customers book through chat, AI handles scheduling, and I get notifications instantly. Best investment for my salon.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    business: "Elite Hair Studio",
    category: "Beauty Salon"
  },
  {
    name: "Sarah Kim",
    username: "@sarah_customer",
    body: "Ordered lunch in 30 seconds through chat. No app downloads, no creating accounts. Just texted 'pizza margherita' and it was delivered. Amazing!",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
    business: "Customer",
    category: "User Experience"
  },
  {
    name: "Ahmed Hassan",
    username: "@ahmed_garage",
    body: "Customers text me about car repairs and AI schedules everything. I see all requests in one dashboard. Went from chaos to organized in a week.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    business: "Hassan Auto Repair",
    category: "Auto Service"
  },
  {
    name: "Linda Park",
    username: "@linda_customer",
    body: "Booked a table for 6 people just by texting the restaurant. Got confirmation in seconds. No calling, no waiting on hold. This is the future.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    business: "Customer",
    category: "User Experience"
  },
  {
    name: "Roberto Silva",
    username: "@roberto_cafe",
    body: "AI takes orders 24/7 even when we're closed. Customers love it, we never lose business. Setup took 10 minutes. ROI was immediate.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    business: "Morning Brew Cafe",
    category: "Coffee Shop"
  },
  {
    name: "Dr. Jennifer Walsh",
    username: "@dr_walsh_clinic",
    body: "Patients book appointments through WhatsApp and I manage everything from the dashboard. Reduced no-shows by 60%. Game changer for healthcare.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    business: "Walsh Medical Clinic",
    category: "Healthcare"
  },
  {
    name: "Mike Johnson",
    username: "@mike_customer",
    body: "Needed urgent car repair. Texted the garage, got quote instantly, booked appointment. All through chat. Easier than calling 10 different places.",
    img: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face",
    business: "Customer",
    category: "User Experience"
  },
  {
    name: "Elena Popov",
    username: "@elena_spa",
    body: "Clients book massages and treatments through simple chat. AI handles everything perfectly. Bookings increased 200% since we started using X-SevenAI.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    business: "Serenity Spa",
    category: "Wellness"
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

const TestimonialCard = ({
  img,
  name,
  username,
  body,
  business,
  category,
}: {
  img: string
  name: string
  username: string
  body: string
  business: string
  category: string
}) => {
  const isCustomer = category === "User Experience"
  
  return (
    <div className="relative w-full max-w-xs overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-[0px_2px_0px_0px_rgba(255,255,255,0.1)_inset] mb-4">
      <div className={`absolute -top-5 -left-5 -z-10 h-40 w-40 rounded-full blur-md ${
        isCustomer 
          ? 'bg-gradient-to-b from-blue-400/10 to-transparent' 
          : 'bg-gradient-to-b from-orange-400/10 to-transparent'
      }`}></div>

      {/* Category Badge */}
      <div className="mb-3">
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${
          isCustomer 
            ? 'bg-blue-500/20 text-blue-300 border-blue-400/30' 
            : 'bg-orange-500/20 text-orange-300 border-orange-400/30'
        }`}>
          {isCustomer ? <Users className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
          {category}
        </span>
      </div>

      <div className="text-white/90 leading-relaxed text-sm mb-4">{body}</div>

      <div className="flex items-center gap-3">
        <img src={img || "/placeholder.svg"} alt={name} height="40" width="40" className="h-10 w-10 rounded-full" />
        <div className="flex flex-col">
          <div className="leading-5 font-medium tracking-tight text-white text-sm">{name}</div>
          <div className="leading-5 tracking-tight text-white/60 text-xs">
            {isCustomer ? 'Customer' : business}
          </div>
        </div>
      </div>
    </div>
  )
}

interface BusinessTestimonialsSectionProps {
  onOpenInstall?: () => void
}

export function BusinessTestimonialsSection({ onOpenInstall }: BusinessTestimonialsSectionProps) {
  return (
    <>
      <style jsx global>{`
        @keyframes scroll-up {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-100%);
          }
        }

        @keyframes scroll-down {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .animate-scroll-up {
          animation: scroll-up 20s linear infinite;
        }

        .animate-scroll-down {
          animation: scroll-down 25s linear infinite;
        }

        .animate-scroll-up-slow {
          animation: scroll-up 30s linear infinite;
        }

        .testimonials-column {
          height: 600px;
          overflow: hidden;
        }

        .testimonials-column:hover .animate-scroll-up,
        .testimonials-column:hover .animate-scroll-down,
        .testimonials-column:hover .animate-scroll-up-slow {
          animation-play-state: paused;
        }
      `}</style>
      
      <section id="testimonials" className="mb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-[540px]">
            <div className="flex justify-center">
              <button
                type="button"
                className="group relative z-[60] mx-auto rounded-full border border-white/20 bg-white/5 px-6 py-1 text-xs backdrop-blur transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-100 md:text-sm"
              >
                <div className="absolute inset-x-0 -top-px mx-auto h-0.5 w-1/2 bg-gradient-to-r from-transparent via-orange-400 to-transparent shadow-2xl transition-all duration-500 group-hover:w-3/4"></div>
                <div className="absolute inset-x-0 -bottom-px mx-auto h-0.5 w-1/2 bg-gradient-to-r from-transparent via-orange-400 to-transparent shadow-2xl transition-all duration-500 group-hover:h-px"></div>
                <span className="relative text-white">Success Stories</span>
              </button>
            </div>
            
            <h2
              className="from-foreground/60 via-foreground to-foreground/60 dark:from-muted-foreground/55 dark:via-foreground dark:to-muted-foreground/55 mt-5 bg-gradient-to-r bg-clip-text text-center text-4xl font-semibold tracking-tighter text-transparent md:text-[54px] md:leading-[60px] __className_bb4e88 relative z-10"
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
              Real Results from Real Businesses
            </h2>

            <p className="mt-5 relative z-10 text-center text-lg text-zinc-500">
              From restaurants to salons, see how businesses and customers are winning with X-SevenAI.
            </p>
          </div>

          <div className="my-16 flex justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
            <div className="testimonials-column">
              <div className="animate-scroll-up">
                {firstColumn.concat(firstColumn).map((testimonial, index) => (
                  <TestimonialCard key={`${testimonial.username}-${index}`} {...testimonial} />
                ))}
              </div>
            </div>

            <div className="hidden md:block testimonials-column">
              <div className="animate-scroll-down">
                {secondColumn.concat(secondColumn).map((testimonial, index) => (
                  <TestimonialCard key={`${testimonial.username}-${index}`} {...testimonial} />
                ))}
              </div>
            </div>

            <div className="hidden lg:block testimonials-column">
              <div className="animate-scroll-up-slow">
                {thirdColumn.concat(thirdColumn).map((testimonial, index) => (
                  <TestimonialCard key={`${testimonial.username}-${index}`} {...testimonial} />
                ))}
              </div>
            </div>
          </div>

          <div className="-mt-8 flex justify-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => window.open('/user-view', '_blank')}
                className="group relative inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-black/50 px-6 py-3 text-sm font-medium text-white transition-all hover:border-blue-500/60 hover:bg-blue-500/10 active:scale-95"
              >
                <div className="absolute inset-x-0 -top-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"></div>
                <div className="absolute inset-x-0 -bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"></div>
                <Users className="h-4 w-4 text-blue-500" />
                Try as Customer
              </button>
              
              <button 
                onClick={() => window.open('/business-view', '_blank')}
                className="group relative inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-black/50 px-6 py-3 text-sm font-medium text-white transition-all hover:border-orange-500/60 hover:bg-orange-500/10 active:scale-95"
              >
                <div className="absolute inset-x-0 -top-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
                <div className="absolute inset-x-0 -bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
                <Building2 className="h-4 w-4 text-orange-500" />
                Try as Business
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}