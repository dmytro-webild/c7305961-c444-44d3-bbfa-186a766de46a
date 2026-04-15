"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import { useState } from 'react';

export default function ContactPage() {
  const [isSent, setIsSent] = useState(false);

  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleApple
            navItems={[
              { name: "Home", id: "/" },
              { name: "Services", id: "/services" },
              { name: "Portfolio", id: "/portfolio" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Lance Digital"
          />
        </div>

        <div id="contact-section" data-section="contact-section">
            {isSent ? (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Thank you!</h2>
                <p>Your inquiry has been successfully sent. We will get back to you shortly.</p>
              </div>
            ) : (
              <ContactText
                text="Let’s Build Your Website"
                background={{ variant: "plain" }}
                useInvertedBackground={false}
                buttons={[{ text: "Send Inquiry", onClick: () => setIsSent(true) }]}
              />
            )}
        </div>

        <div id="footer-main" data-section="footer-main">
            <FooterBase
            logoText="Lance Digital"
            columns={[
              { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }] },
              { title: "Services", items: [{ label: "Web Design", href: "/services" }, { label: "SEO", href: "/services" }] },
            ]}
            copyrightText="© 2025 Lance Digital. All rights reserved."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}