"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="portfolio-grid" data-section="portfolio-grid">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Restaurant",
          name: "Coastal Bistro",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222573132-7deefea0.png?_wi=1",
        },
        {
          id: "2",
          brand: "Gym",
          name: "Iron Haven Fitness",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222584663-63bb7dfc.png?_wi=1",
        },
        {
          id: "3",
          brand: "Salon",
          name: "Urban Style Studio",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222594962-fb22cf8a.png",
        },
        {
          id: "4",
          brand: "Contractor",
          name: "Precision Build Group",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222605557-ce75e871.png",
        },
        {
          id: "5",
          brand: "Coffee",
          name: "Morning Brew Cafe",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222616075-5847e2ba.png",
        },
        {
          id: "6",
          brand: "Clinic",
          name: "Central Wellness Hub",
          price: "View Project",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222624649-409dddca.png",
        },
      ]}
      title="Our Work"
      description="Showcasing high-performing sites across various industries."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Design Insights"
      description="Learn more about what makes a high-converting website."
      blogs={[
        {
          id: "1",
          category: "SEO",
          title: "Why Local SEO Matters",
          excerpt: "Ranking in your town is essential.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222573132-7deefea0.png?_wi=2",
          authorName: "Lance Team",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-small-busin-1776222520035-ffaf7f11.png",
          date: "Jan 2025",
        },
        {
          id: "2",
          category: "Design",
          title: "Mobile First Strategy",
          excerpt: "Users are browsing on phones more than ever.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222584663-63bb7dfc.png?_wi=2",
          authorName: "Lance Team",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-cafe-owner-looking-1776222529080-dfa84561.png",
          date: "Feb 2025",
        },
      ]}
    />
  </div>

  <div id="footer-main" data-section="footer-main">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222706904-a1fdaf26.png?_wi=3"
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
