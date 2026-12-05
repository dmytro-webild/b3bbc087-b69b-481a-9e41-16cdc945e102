import HeroSplitHorizon from "@/components/sections/hero/HeroSplitHorizon";
import ServicesStackedChannels from "@/components/sections/features/ServicesStackedChannels";
import PricingSpecSheet from "@/components/sections/pricing/PricingSpecSheet";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import TestimonialClientIndex from "@/components/sections/testimonial/TestimonialClientIndex";
import FaqLogIndex from "@/components/sections/faq/FaqLogIndex";
import ContactBeaconForm from "@/components/sections/contact/ContactBeaconForm";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";
import QuoteTransition from "@/components/sections/quote/QuoteTransition";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage />

      <LoaderCrosshairLock
        brand="Velocity Thrust"
        coordinates="N 25.20 / E 55.27"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="Digital Growth"
          titleBottom="Creative Tech"
          description="We connect marketing, technology and AI into growth systems that attract customers, convert opportunities and scale your business."
          readout={{
            value: "Est. 2024",
            label: "Precision engineering for ambitious enterprises"
          }}
          beacon={{
            label: "Global Operations Node",
            coordinates: "N 25.20 / E 55.27",
            elevation: 15
          }}
          primaryButton={{
            text: "Explore system",
            href: "#services"
          }}
          secondaryButton={{
            text: "LET'S TALK",
            href: "#contact"
          }}
          scrollLabel="Scroll to enter"
          introDelay={1.6}
        />
      </div>

      <QuoteTransition
        number="01"
        label="Philosophy"
        quote="The most interesting ideas rarely arrive looking like the most sensible ones."
      />

      <div id="services" data-webild-section="ServicesStackedChannels" data-webild-section-id="ServicesStackedChannels-1" data-section="services" className="relative z-10" data-terrain="valley">
        <ServicesStackedChannels
          label="Capabilities"
          title="EVERYTHING IT TAKES TO BUILD A BRAND AND GROW IT"
          items={[
            {
              title: "SEO 2.0 (SEO/AEO/GEO)",
              description: "Generative engine optimization and algorithm-proof search authority.",
              channel: "CH 01"
            },
            {
              title: "PAID MEDIA ENGINE",
              description: "Precision Meta and Google acquisition channels driven by conversion intent.",
              channel: "CH 02"
            },
            {
              title: "EDITORIAL & CONTENT",
              description: "Surreal visual media, CGI product showcases, and editorial writing.",
              channel: "CH 03"
            },
            {
              title: "WEBSITE DESIGN & CRO",
              description: "Immersive 3D platforms built with brutalist precision to maximize conversion.",
              channel: "CH 04"
            },
            {
              title: "BRAND STRATEGY & POSITIONING",
              description: "Category leadership positioning for fast-scaling digital powerhouses.",
              channel: "CH 05"
            }
          ]}
          note="Engineering authority and scalable revenue pipelines."
          linkButton={{
            text: "View pathways",
            href: "#pricing"
          }}
        />
      </div>

      <QuoteTransition
        number="02"
        label="System Integration"
        quote="The problem isn't a lack of marketing. It's a lack of integration."
      />

      <div id="pricing" data-webild-section="PricingSpecSheet" data-webild-section-id="PricingSpecSheet-1" data-section="pricing" className="relative z-10" data-terrain="valley">
        <PricingSpecSheet
          label="Pathways"
          title="Structures aligned to your growth stage"
          items={[
            {
              title: "STAGE 1",
              price: "LAUNCH",
              description: "Core technical setup, search indexing, and brutalist digital foundations.",
              features: [
                {
                  label: "Audit",
                  value: "Technical SEO & AEO"
                },
                {
                  label: "Build",
                  value: "UX & 3D Web Core"
                },
                {
                  label: "Strategy",
                  value: "Content Architecture"
                },
                {
                  label: "Target",
                  value: "Rapid Search Indexing"
                }
              ],
              button: {
                text: "Start Launch",
                href: "#contact"
              }
            },
            {
              title: "STAGE 2",
              price: "ACCELERATE",
              description: "Multi-channel traffic acquisition cycles and generative engine authority.",
              features: [
                {
                  label: "Audit",
                  value: "Paid Media Channel"
                },
                {
                  label: "Build",
                  value: "Editorial Content Engine"
                },
                {
                  label: "Strategy",
                  value: "Advanced Organic Growth"
                },
                {
                  label: "Target",
                  value: "AEO Citation Dominance"
                }
              ],
              button: {
                text: "Start Accelerate",
                href: "#contact"
              }
            },
            {
              title: "STAGE 3",
              price: "SCALE",
              description: "Full-funnel CRO engineering and predictive analytics optimization.",
              features: [
                {
                  label: "Audit",
                  value: "Conversion Funnel Architecture"
                },
                {
                  label: "Build",
                  value: "Custom Analytics Engine"
                },
                {
                  label: "Strategy",
                  value: "Global Market Dominance"
                },
                {
                  label: "Target",
                  value: "Maximum Lead Velocity"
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

      <QuoteTransition
        number="03"
        label="Culture & Growth"
        quote="Good marketing borrows more from culture than from other marketing."
      />

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Creative Tech & Search Proof"
          title="Selected Editorial & Technical Field Work"
          linkButton={{
            text: "Engage Growth Team",
            href: "#contact"
          }}
          items={[
            {
              title: "Bharuch Search Keyword Experiment",
              category: "Search Test",
              meta: "Ranked in 48 Hours • N 21.70 / E 72.99",
              imageSrc: "https://img.b2bpic.net/free-photo/trans-man-work-with-laptop_23-2149409845.jpg",
              imageAlt: "Trans man at work with laptop"
            },
            {
              title: "Generative Engine & AEO Schema Test",
              category: "AEO Optimization",
              meta: "Organic Citation Node",
              imageSrc: "https://img.b2bpic.net/free-photo/famous-canadian-museum-history-touching-magical-night-sky-gatineau-canada_181624-13315.jpg",
              imageAlt: "Famous Canadian Museum of History touching the magical night sky in Gatineau, Canada"
            },
            {
              title: "High-CRO Funnel & 3D Web Architecture",
              category: "Web Engineering",
              meta: "Custom Lead Capture Engine",
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-portrait-stunning-sexy-young-blonde-woman-with-trendy-braids-sparkling-bra-net-top-she-is-holding-peace-sign-by-eye-making-pouting-lips-bright-blue-red-light_132075-13269.jpg",
              imageAlt: "Fashion portrait of stunning sexy young blonde woman with trendy braids and sparkling bra under the net top She is holdi"
            },
            {
              title: "Multi-Regional Paid Media Strategy",
              category: "Paid Media",
              meta: "Dubai • London • US Acquisition",
              imageSrc: "https://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301533.jpg",
              imageAlt: "Optical fiber background"
            },
            {
              title: "Obsidian Brand System & Digital Identity",
              category: "Brand Strategy",
              meta: "Global Positioning",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-neon-triangle_23-2151293920.jpg",
              imageAlt: "3d rendering of neon triangle"
            },
            {
              title: "Algorithmic Email & Outreach Engine",
              category: "Growth Automation",
              meta: "High-Intent Direct Channels",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-view-skylight-hong-kong-residential-old-architecture_181624-43487.jpg",
              imageAlt: "Low angle view of the skylight in Hong Kong Residential old architecture"
            }
          ]}
        />
      </div>

      <QuoteTransition
        number="04"
        label="Synergy"
        quote="Where creativity meets the mechanics of growth."
      />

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
              quote: "Their approach to digital growth is unlike anything I have seen. Swiss precision with real creative heart and dark luxury aesthetics.",
              name: "Leah Price",
              role: "Founder, E-Com",
              imageSrc: "https://img.b2bpic.net/free-photo/shallow-focus-shot-attractive-blonde-hair-caucasian-female-posing-camera_181624-55009.jpg",
              imageAlt: "Shallow focus shot of an attractive blonde hair Caucasian female posing at camera"
            },
            {
              client: "Apex Software",
              quote: "Velocity Thrust transformed our organic strategy in weeks. Truly exceptional technical SEO and AEO results.",
              name: "Tyler Graham",
              role: "CEO, SaaS",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-serious-business-leader-looking-upwards_1262-4830.jpg",
              imageAlt: "Closeup of Serious Business Leader Looking Upwards"
            },
            {
              client: "Lumina Studio",
              quote: "Immersive 3D design that does not sacrifice technical performance. A rare balance in modern creative agencies.",
              name: "Priya Okafor",
              role: "Creative Director",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-portrait-with-light-effects_23-2151118206.jpg",
              imageAlt: "Abstract portrait with light effects"
            },
            {
              client: "Kensington Goods",
              quote: "We saw immediate impact from their conversion strategy and paid ads engine. Thorough, analytical, and visually stunning.",
              name: "Owen Hughes",
              role: "Owner, Retail",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-bearded-male-with-crossed-arms-dressed-blue-jacket-grey-vignette-background_613910-20111.jpg",
              imageAlt: "Studio portrait of bearded male with crossed arms, dressed in a blue jacket over grey vignette background."
            },
            {
              client: "Verde Living",
              quote: "The creative and technical engineering align perfectly. Our brand voice and digital revenue lead the market.",
              name: "Chloe Shaw",
              role: "Founder, Wellness",
              imageSrc: "https://img.b2bpic.net/free-photo/young-scholar-focuses-intently-her-exam-preparations-campus-library_482257-117877.jpg",
              imageAlt: "Young scholar focuses intently on her exam preparations in the campus library"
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
          imageSrc="https://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283251.jpg"
          imageAlt="Abstract city building shadows"
          meta="Global digital performance studio"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
        />
      </div>

      <QuoteTransition
        number="05"
        label="Reflection"
        quote="You made it this far. Curiosity looks good on you."
        variant="footer"
      />
    </>
  );
}
