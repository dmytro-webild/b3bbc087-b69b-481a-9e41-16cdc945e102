import { Outlet } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudCorners
          brand="Velocity Thrust"
          navItems={[
            {
              name: "System",
              href: "#hero"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Pathways",
              href: "#pricing"
            },
            {
              name: "Case Study",
              href: "#gallery"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          contactLink={{
            text: "hello@velocitythrust.com",
            href: "mailto:hello@velocitythrust.com"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-10" data-terrain="calm">
        <FooterHorizonMark
          brand="Velocity Thrust"
          coordinates="25.20 N / 55.27 E"
          location="Dubai • London • Bharuch"
          copyright="© 2026 Velocity Thrust. All rights reserved."
          backToTop={{
            text: "Back to top",
            href: "#hero"
          }}
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          columns={[
            {
              title: "Capabilities",
              items: [
                {
                  text: "Growth System",
                  href: "#services"
                },
                {
                  text: "SEO & Indexing",
                  href: "#gallery"
                },
                {
                  text: "Client Proof",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Engagement",
              items: [
                {
                  text: "Pathways",
                  href: "#pricing"
                },
                {
                  text: "Methodology",
                  href: "#faq"
                },
                {
                  text: "Direct Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Direct Channels",
              items: [
                {
                  text: "hello@velocitythrust.com",
                  href: "mailto:hello@velocitythrust.com"
                },
                {
                  text: "+91 96014 51654",
                  href: "https://wa.me/919601451654"
                },
                {
                  text: "Start Project",
                  href: "#contact"
                }
              ]
            }
          ]}
          positionText="Global Operations"
        />
      </footer>
    </div>
  );
}
