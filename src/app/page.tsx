"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCart from '@/components/ecommerce/cart/ProductCart';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { BarChart, Layout, Search, Smartphone, Zap } from "lucide-react";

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

  <div id="home-hero" data-section="home-hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="We Build Websites That Bring You Customers"
      description="Lance Digital helps local businesses thrive with professional, mobile-friendly, and fast websites. Stop losing leads—start converting them today."
      kpis={[
        {
          value: "100%",
          label: "Mobile Optimized",
        },
        {
          value: "2x",
          label: "Faster Loading",
        },
        {
          value: "SEO",
          label: "Ready Structures",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Get a Free Quote",
          href: "/contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222487889-231b5b74.png"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-small-busin-1776222520035-ffaf7f11.png",
          alt: "Small business owner 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-cafe-owner-looking-1776222529080-dfa84561.png",
          alt: "Small business owner 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-local-gym-m-1776222538956-affc9906.png",
          alt: "Small business owner 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-salon-owner-1776222550653-ec97098c.png",
          alt: "Small business owner 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-contractor--1776222563212-59c1c94a.png",
          alt: "Small business owner 5",
        },
      ]}
      avatarText="Trusted by 50+ local businesses"
      marqueeItems={[
        {
          type: "text-icon",
          text: "SEO Optimized",
          icon: Search,
        },
        {
          type: "text-icon",
          text: "Mobile First",
          icon: Smartphone,
        },
        {
          type: "text-icon",
          text: "Fast Performance",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Modern UX",
          icon: Layout,
        },
        {
          type: "text-icon",
          text: "Growth Focused",
          icon: BarChart,
        },
      ]}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
    />
  </div>

  <div id="home-features" data-section="home-features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Smartphone,
          title: "Mobile-First Design",
          description: "Beautiful, responsive websites that look great on any device.",
        },
        {
          icon: Zap,
          title: "Blazing Fast Speeds",
          description: "Engineered for speed to keep your customers engaged and minimize bounce rates.",
        },
        {
          icon: Search,
          title: "Local SEO Ready",
          description: "Built from the ground up to help you rank higher on local search results.",
        },
      ]}
      title="Why Choose Lance Digital"
      description="We don't just build websites; we create digital engines that grow your local business."
    />
  </div>

  <div id="testimonials-main" data-section="testimonials-main">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Jan 2025",
          title: "Cafe Owner",
          quote: "Lance Digital completely transformed our online presence. We've seen a 40% increase in bookings!",
          tag: "Restaurant",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-small-busin-1776222520035-ffaf7f11.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-small-busin-1776222642808-441757cd.png",
        },
        {
          id: "2",
          name: "Michael Chen",
          date: "Dec 2024",
          title: "Gym Manager",
          quote: "Professional, fast, and very affordable. My gym looks modern again.",
          tag: "Gym",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-cafe-owner-looking-1776222529080-dfa84561.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-cafe-owner-looking-1776222653456-d62e5b9c.png",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          date: "Nov 2024",
          title: "Owner",
          quote: "They made our salon website look stunning on all phones. Fantastic service.",
          tag: "Salon",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-local-gym-m-1776222538956-affc9906.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-local-gym-m-1776222662158-08d5ae7a.png",
        },
        {
          id: "4",
          name: "David Kim",
          date: "Oct 2024",
          title: "Director",
          quote: "The SEO work was solid. We're ranking on page 1 now.",
          tag: "Services",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-salon-owner-1776222550653-ec97098c.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-portrait-of-a-local-salon-owner-1776222675492-9c46cb61.png",
        },
        {
          id: "5",
          name: "Linda Wu",
          date: "Sep 2024",
          title: "Manager",
          quote: "A truly seamless experience from start to finish. Highly recommend.",
          tag: "Consulting",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-contractor--1776222563212-59c1c94a.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-professional-portrait-of-a-contractor--1776222684788-0cee3e11.png",
        },
      ]}
      title="Loved by Business Owners"
      description="See how we've helped others achieve their digital potential."
    />
  </div>

  <div id="ecommerce" data-section="ecommerce">
      <ProductCart />
  </div>

  <div id="footer-main" data-section="footer-main">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CKYvzBp9a3Jl3YoTTFUEK2LbOU/a-high-end-clean-dashboard-interface-for-1776222706904-a1fdaf26.png?_wi=1"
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
