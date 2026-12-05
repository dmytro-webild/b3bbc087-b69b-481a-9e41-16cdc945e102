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
      <TerrainDotStage />

      <LoaderCrosshairLock
        brand="Velocity Thrust"
        coordinates="N 25.20 / E 55.27"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="Digital Growth"
          titleBottom="Creative Tech"
          description="We build high-performance digital strategies and dark luxury web experiences for global brands."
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
            text: "Get in touch",
            href: "#contact"
          }}
          scrollLabel="Scroll to enter"
          introDelay={1.6}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackedChannels" data-webild-section-id="ServicesStackedChannels-1" data-section="services" className="relative z-10" data-terrain="valley">
        <ServicesStackedChannels
          label="Capabilities"
          title="Technical performance meets dark luxury"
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
              imageSrc: "photo://surreal cgi dark obsidian monolith in deep space floating glowing sapphire blue light",
              imageAlt: "Surreal CGI dark obsidian monolith floating in space with sapphire blue ambient light"
            },
            {
              title: "Generative Engine & AEO Schema Test",
              category: "AEO Optimization",
              meta: "Organic Citation Node",
              imageSrc: "photo://brutalist black stone architecture dramatic shadow dark starry night sky",
              imageAlt: "Brutalist black monolith architecture against dark starry night sky"
            },
            {
              title: "High-CRO Funnel & 3D Web Architecture",
              category: "Web Engineering",
              meta: "Custom Lead Capture Engine",
              imageSrc: "photo://experimental editorial high fashion portrait dark sapphire lighting silver glow",
              imageAlt: "Experimental editorial shot with sapphire blue lighting and silver highlights"
            },
            {
              title: "Multi-Regional Paid Media Strategy",
              category: "Paid Media",
              meta: "Dubai • London • US Acquisition",
              imageSrc: "photo://abstract quantum light motion trails deep navy blue dark background",
              imageAlt: "Abstract quantum light motion trails in deep sapphire blue"
            },
            {
              title: "Obsidian Brand System & Digital Identity",
              category: "Brand Strategy",
              meta: "Global Positioning",
              imageSrc: "photo://3d abstract geometric obsidian glass prism dark space light refraction",
              imageAlt: "3D abstract geometric obsidian glass prism in dark space"
            },
            {
              title: "Algorithmic Email & Outreach Engine",
              category: "Growth Automation",
              meta: "High-Intent Direct Channels",
              imageSrc: "photo://futuristic brutalist interior dark monochrome stone midnight atmosphere",
              imageAlt: "Futuristic brutalist interior with dark stone and midnight blue ambient glow"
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
              quote: "Their approach to digital growth is unlike anything I have seen. Swiss precision with real creative heart and dark luxury aesthetics.",
              name: "Leah Price",
              role: "Founder, E-Com",
              imageSrc: "photo://editorial portrait confident female founder dark luxury sapphire lighting studio",
              imageAlt: "Editorial portrait of female founder in dark luxury studio"
            },
            {
              client: "Apex Software",
              quote: "Velocity Thrust transformed our organic strategy in weeks. Truly exceptional technical SEO and AEO results.",
              name: "Tyler Graham",
              role: "CEO, SaaS",
              imageSrc: "photo://editorial portrait thoughtful male CEO elegant black suit dark background",
              imageAlt: "Editorial portrait of male CEO in elegant black suit"
            },
            {
              client: "Lumina Studio",
              quote: "Immersive 3D design that does not sacrifice technical performance. A rare balance in modern creative agencies.",
              name: "Priya Okafor",
              role: "Creative Director",
              imageSrc: "photo://editorial portrait creative director woman dark moody studio aesthetic",
              imageAlt: "Editorial portrait of creative director woman in dark studio"
            },
            {
              client: "Kensington Goods",
              quote: "We saw immediate impact from their conversion strategy and paid ads engine. Thorough, analytical, and visually stunning.",
              name: "Owen Hughes",
              role: "Owner, Retail",
              imageSrc: "photo://editorial portrait stylish businessman dark graphite background high contrast",
              imageAlt: "Editorial portrait of stylish businessman on dark background"
            },
            {
              client: "Verde Living",
              quote: "The creative and technical engineering align perfectly. Our brand voice and digital revenue lead the market.",
              name: "Chloe Shaw",
              role: "Founder, Wellness",
              imageSrc: "photo://editorial portrait young tech founder dark midnight atmosphere",
              imageAlt: "Editorial portrait of young tech founder in dark studio"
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
          imageSrc="photo://brutalist black glass architectural facade deep space stars background"
          imageAlt="Brutalist black glass architectural facade with deep space stars background"
          meta="Global digital performance studio"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
