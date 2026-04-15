"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import { BarChart, Layout, RotateCw, Wrench } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "Portfolio",
          id: "/portfolio",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Lance Digital"
    />
  </div>

  <div id="services-list" data-section="services-list">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Layout,
          title: "Website Design",
          description: "Full-service custom website design tailored to your brand identity.",
        },
        {
          icon: RotateCw,
          title: "Website Redesign",
          description: "Give your outdated site a modern, high-converting facelift.",
        },
        {
          icon: BarChart,
          title: "SEO Basics",
          description: "Essential optimizations to make sure local customers find your business online.",
        },
        {
          icon: Wrench,
          title: "Maintenance & Updates",
          description: "Keep your site secure, updated, and performing optimally at all times.",
        },
      ]}
      title="Our Professional Services"
      description="Comprehensive web solutions tailored for your business needs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about our web design process."
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "1",
          title: "How long does a site take?",
          content: "Typically 2-4 weeks depending on complexity.",
        },
        {
          id: "2",
          title: "Is hosting included?",
          content: "We provide hosting guidance and setup assistance.",
        },
      ]}
    />
  </div>

  <div id="footer-main" data-section="footer-main">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222706904-a1fdaf26.png?_wi=2"
      logoText="Lance Digital"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Web Design",
              href: "/services",
            },
            {
              label: "SEO",
              href: "/services",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Lance Digital. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
