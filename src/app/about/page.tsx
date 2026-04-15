"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterMedia from '@/components/sections/footer/FooterMedia';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TeamCardOne from '@/components/sections/team/TeamCardOne';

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

  <div id="about-section" data-section="about-section">
      <MediaAbout
      useInvertedBackground={false}
      title="Helping Local Businesses Grow"
      description="Lance Digital was founded on the simple idea that professional web design should be accessible to everyone. We believe your business deserves to compete with the biggest names in town without spending a fortune."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222634664-3a20a4cb.png"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Expert Team"
      description="Meet the creative minds building the next generation of local websites."
      members={[
        {
          id: "1",
          name: "Alex R.",
          role: "Lead Designer",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-salon-owner-1776222550653-ec97098c.png",
        },
        {
          id: "2",
          name: "Sarah K.",
          role: "SEO Strategist",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-contractor--1776222563212-59c1c94a.png",
        },
      ]}
    />
  </div>

  <div id="footer-main" data-section="footer-main">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222706904-a1fdaf26.png?_wi=4"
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
