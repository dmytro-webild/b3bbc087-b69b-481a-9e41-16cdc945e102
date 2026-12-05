import HeroSplitHorizon from "@/components/sections/hero/HeroSplitHorizon";
import ServicesStackedChannels from "@/components/sections/features/ServicesStackedChannels";
import PricingSpecSheet from "@/components/sections/pricing/PricingSpecSheet";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import TestimonialClientIndex from "@/components/sections/testimonial/TestimonialClientIndex";
import FaqLogIndex from "@/components/sections/faq/FaqLogIndex";
import ContactBeaconForm from "@/components/sections/contact/ContactBeaconForm";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage

      />

      <LoaderCrosshairLock
        brand="Velocity Thrust"
        coordinates="N 25.20 / E 55.27"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="Digital Growth"
          titleBottom="Creative Tech"
          description="We build high-performance digital strategies and immersive websites with Swiss precision."
          readout={{
            value: "Est. 2024",
            label: "Precision growth for ambitious brands"
          }}
          beacon={{
            label: "Global Node",
            coordinates: "N 25.20 / E 55.27",
            elevation: 15
          }}
          primaryButton={{
            text: "Explore system",
            href: "#services"
          }}
          secondaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.6}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackedChannels" data-webild-section-id="ServicesStackedChannels-1" data-section="services" className="relative z-10" data-terrain="valley">
        <ServicesStackedChannels
          label="Capabilities"
          title="Technical performance meets sharp creative"
          items={[
            {
              title: "SEO 2.0",
              description: "Optimization for Google, answer engines, and AI search.",
              channel: "CH 01"
            },
            {
              title: "PAID ADS",
              description: "Google and Meta campaigns driven by clear intent.",
              channel: "CH 02"
            },
            {
              title: "SOCIAL CONTENT",
              description: "Editorial visual media and strategic brand positioning.",
              channel: "CH 03"
            },
            {
              title: "WEB DESIGN",
              description: "Fast web platforms optimized to convert high intent leads.",
              channel: "CH 04"
            },
            {
              title: "BRAND STRATEGY",
              description: "Category positioning for fast-growing digital brands.",
              channel: "CH 05"
            }
          ]}
          note="Engineering authority and scalable revenue pipelines."
          linkButton={{
            text: "View pricing",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingSpecSheet" data-webild-section-id="PricingSpecSheet-1" data-section="pricing" className="relative z-10" data-terrain="valley">
        <PricingSpecSheet
          label="Pathways"
          title="Structures aligned to your stage"
          items={[
            {
              title: "Launch",
              price: "Stage 1",
              period: "per phase",
              description: "Core technical setup and search indexing foundations.",
              features: [
                {
                  label: "Audit",
                  value: "Technical SEO"
                },
                {
                  label: "Build",
                  value: "UX Website"
                },
                {
                  label: "Strategy",
                  value: "Content Roadmap"
                },
                {
                  label: "Target",
                  value: "Search Indexing"
                }
              ],
              button: {
                text: "Start Launch",
                href: "#contact"
              }
            },
            {
              title: "Accelerate",
              price: "Stage 2",
              period: "per phase",
              description: "Rapid visibility cycles and multi-channel traffic growth.",
              features: [
                {
                  label: "Audit",
                  value: "Paid Media"
                },
                {
                  label: "Build",
                  value: "Content Engine"
                },
                {
                  label: "Strategy",
                  value: "Advanced SEO"
                },
                {
                  label: "Target",
                  value: "AEO & Search"
                }
              ],
              button: {
                text: "Start Accelerate",
                href: "#contact"
              }
            },
            {
              title: "Scale",
              price: "Stage 3",
              period: "per phase",
              description: "Comprehensive funnel engineering and analytics performance tuning.",
              features: [
                {
                  label: "Audit",
                  value: "CRO Funnel"
                },
                {
                  label: "Build",
                  value: "Analytics Engine"
                },
                {
                  label: "Strategy",
                  value: "Full Funnel"
                },
                {
                  label: "Target",
                  value: "Funnel Tuning"
                }
              ],
              button: {
                text: "Start Scale",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Search Proof"
          title="Performance & Search Field Work"
          linkButton={{
            text: "Engage Growth Team",
            href: "#contact"
          }}
          items={[
            {
              title: "Bharuch Search Keyword Test",
              category: "Search Test",
              meta: "Ranked in 48 Hours",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-home-office-with-desktop-pc-monitor-displaying-business-analytics_482257-130255.jpg",
              imageAlt: "Modern home office with desktop PC monitor displaying business analytics"
            },
            {
              title: "Generative Engine Schema Test",
              category: "AEO Optimization",
              meta: "Organic Citation",
              imageSrc: "https://img.b2bpic.net/free-photo/tired-woman-hurting-from-too-much-stress-accumulated-while-coding_482257-116471.jpg",
              imageAlt: "Tired woman hurting from too much stress accumulated while coding"
            },
            {
              title: "High CRO Funnel Architecture",
              category: "Web Engineering",
              meta: "Custom Lead Capture",
              imageSrc: "https://img.b2bpic.net/free-photo/man-using-laptop-night-top-view-web-banner-with-copy-space_169016-53607.jpg",
              imageAlt: "Man using laptop at night top view web banner with copy space"
            },
            {
              title: "Multi Regional Ad Strategy",
              category: "Paid Media",
              meta: "Global Acquisition",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-watching-phone-screen-business-evolution-close-up_482257-32836.jpg",
              imageAlt: "Businessman watching on the phone screen business evolution. Close-up"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialClientIndex" data-webild-section-id="TestimonialClientIndex-1" data-section="testimonial" className="relative z-10" data-terrain="valley">
        <TestimonialClientIndex
          label="Feedback"
          title="Proven Growth Partners"
          button={{
            text: "Start Project",
            href: "#contact"
          }}
          items={[
            {
              client: "Vanguard Commerce",
              quote: "Their approach to digital growth is unlike anything I have seen. Swiss precision with real creative heart.",
              name: "Leah Price",
              role: "Founder, E-Com",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-standing-wall_23-2148415941.jpg",
              imageAlt: "Beautiful woman standing next to wall"
            },
            {
              client: "Apex Software",
              quote: "Velocity Thrust transformed our organic strategy in weeks. Truly exceptional technical SEO results.",
              name: "Tyler Graham",
              role: "CEO, SaaS",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-9486.jpg",
              imageAlt: "Portrait of brutal bearded macho male dressed in a suit over dark grey background."
            },
            {
              client: "Lumina Studio",
              quote: "Immersive design that does not sacrifice technical performance. A rare balance in modern agencies.",
              name: "Priya Okafor",
              role: "Creative Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-businesswoman-office_23-2148452664.jpg",
              imageAlt: "Portrait of confident businesswoman at the office"
            },
            {
              client: "Kensington Goods",
              quote: "We saw immediate impact from their conversion strategy and paid ads. Extremely thorough and data-focused.",
              name: "Owen Hughes",
              role: "Owner, Retail",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-thoughtful-stylish-businessman-with-serious-face-elegant-formal-suit-glasses-isolated-dark-background_613910-19543.jpg",
              imageAlt: "Close-up portrait of a thoughtful stylish businessman with serious face in an elegant formal suit and glasses. Isolated on a dark background."
            },
            {
              client: "Verde Living",
              quote: "The creative and technical engineering align perfectly. Our brand voice is finally being heard.",
              name: "Chloe Shaw",
              role: "Founder, Wellness",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-smiling-young-woman-standing-near-window_23-2147857243.jpg",
              imageAlt: "Side view of smiling young woman standing near the window"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqLogIndex" data-webild-section-id="FaqLogIndex-1" data-section="faq" className="relative z-10" data-terrain="valley">
        <FaqLogIndex
          label="Questions"
          title="Before working together"
          button={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "What is the Velocity Thrust methodology?",
              description: "We execute through four distinct stages: Understand, Connect, Build, and Optimise. Every decision is grounded in analytics and conversion data."
            },
            {
              title: "How quickly can we expect search results?",
              description: "Index speeds vary by domain history and technical health. We focus on sustainable architecture rather than artificial short-term tactics."
            },
            {
              title: "Do you provide ranking guarantees?",
              description: "No. Search algorithms update constantly, so we avoid false promises. We focus on technical precision, intent mapping, and measurable conversion gains."
            },
            {
              title: "How do day-to-day communications work?",
              description: "We maintain direct alignment through email and WhatsApp for regular updates, campaign monitoring, and ongoing optimization."
            },
            {
              title: "Which business stages do you serve?",
              description: "We work primarily with ambitious founders, startups, SMEs, and mid-market companies seeking stronger digital performance."
            },
            {
              title: "How do we start an engagement?",
              description: "Reach out via email or WhatsApp to schedule an initial discovery review where we assess your current digital footprint."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactBeaconForm" data-webild-section-id="ContactBeaconForm-1" data-section="contact" className="relative z-10" data-terrain="calm">
        <ContactBeaconForm
          title="Initiate your growth project"
          fields={[
            {
              name: "name",
              label: "Full name",
              type: "text",
              placeholder: "Your name",
              required: true
            },
            {
              name: "email",
              label: "Work email",
              type: "email",
              placeholder: "hello@velocitythrust.com",
              required: true
            },
            {
              name: "company",
              label: "Company website",
              type: "text",
              placeholder: "company.com",
              required: false
            },
            {
              name: "message",
              label: "Growth goals",
              type: "textarea",
              placeholder: "Tell us about your objectives",
              required: true
            }
          ]}
          submitText="Submit inquiry"
          successText="Inquiry received. We reply shortly."
          imageSrc="https://img.b2bpic.net/free-photo/close-up-laptop-running-data-insights-empty-dark-office-late-night_482257-130090.jpg"
          imageAlt="Close up of laptop running data insights in empty dark office late at night"
          meta="Global digital performance studio"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
