"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { useState } from "react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (email: string) => {
    // Simulate form submission
    console.log("Form submitted with email:", email);
    setSubmitted(true);
  };

  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarLayoutFloatingInline
            navItems={[
              { name: "Home", id: "/" },
              { name: "Services", id: "/services" },
              { name: "Portfolio", id: "/portfolio" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Lance Digital"
            button={{ text: "Get Started" }}
          />
        </div>

        <div id="contact-section" data-section="contact-section">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                <p className="text-lg">Your inquiry has been sent successfully. We'll be in touch soon.</p>
              </div>
            ) : (
              <ContactSplitForm
                useInvertedBackground={false}
                title="Let’s Build Your Website"
                description="Ready to get more customers? Fill out the form below and we'll reach out to discuss your project. You can also reach us directly at 971-471-6843."
                inputs={[
                  { name: "name", type: "text", placeholder: "Name", required: true },
                  { name: "email", type: "email", placeholder: "Email", required: true },
                ]}
                textarea={{ name: "message", placeholder: "Tell us about your business", rows: 4, required: true }}
                imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222697285-536dbf67.png?_wi=1"
                onSubmit={(email) => handleSubmit(email)}
              />
            )}
        </div>

        <div id="contact" data-section="contact">
            <ContactSplit
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            tag="Stay Connected"
            title="Join Our Newsletter"
            description="Receive monthly web design tips to help your business grow."
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222697285-536dbf67.png?_wi=2"
            mediaAnimation="opacity"
          />
        </div>

        <div id="footer-main" data-section="footer-main">
            <FooterMedia
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222706904-a1fdaf26.png"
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