"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { useState } from "react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (email: string) => {
    console.log("Form submitted with email:", email);
    setSubmitted(true);
  };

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
                { name: "Contact", id: "/contact" }
              ]}
              brandName="Lance Digital"
            />
        </div>

        <div id="contact-form" data-section="contact-form">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                <p className="text-lg">Your inquiry has been sent successfully. We'll be in touch soon.</p>
              </div>
            ) : (
              <ContactCTA
                tag="Contact Us"
                title="Let’s Build Your Website"
                description="Ready to get more customers? Fill out the form below and we'll reach out to discuss your project."
                buttons={[{ text: "Submit Inquiry", onClick: () => handleSubmit("user@example.com") }]}
                background={{ variant: "plain" }}
                useInvertedBackground={false}
              />
            )}
        </div>

        <div id="footer" data-section="footer">
            <FooterBaseCard
              logoText="Lance Digital"
              columns={[
                { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }] },
              ]}
              copyrightText="© 2025 Lance Digital. All rights reserved."
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}