import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import kragbuzzLogo from "@/assets/kragbuzz/kragbuzz-logo.png";
import storyImage from "@/assets/kragbuzz/company-story.jpg";
import fansLogo from "@/assets/kragbuzz/ap-fans-logo.png";
import stampingsLogo from "@/assets/kragbuzz/ar-stampings-logo.png";
import tipTopLogo from "@/assets/kragbuzz/tiptop-paintbrushes-logo.png";
import communicationsLogo from "@/assets/kragbuzz/kb-communications-logo.png";
import studioLogo from "@/assets/kragbuzz/anju-art-studio-logo.png";
import groupManagementLogo from "@/assets/kragbuzz/kragbuzz-group-management-logo.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "KragBuzz | Online Sportswear Company" },
      {
        name: "description",
        content:
          "Discover the KragBuzz portfolio: sportswear, fitness, caps, sports media and a wider family of ventures, brought together under one name.",
      },
      { property: "og:title", content: "KragBuzz | Online Sportswear Company" },
      {
        property: "og:description",
        content:
          "A portfolio of sports, fitness, caps, media and ventures brought together under KragBuzz.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const portfolio = [
  {
    name: "KragBuzz",
    category: "SPORTSWEAR & TEAMWEAR",
    href: "https://kragbuzz.com/",
    image: "/full/kragbuzz.png",
    className: "portfolio-card--kragbuzz",
    number: "01",
  },
  {
    name: "KragBuzz Retail",
    category: "MULTI-SPORT RETAIL",
    href: "https://kragbuzzsports.com/kragbuzz-retail/",
    image: "/full/kragbuzzretail.png",
    className: "portfolio-card--retail",
    number: "02",
  },
  {
    name: "SportzOclock",
    category: "SPORTS MEDIA & NEWS",
    href: "https://sportzoclock.com/",
    image: "/full/sportzoclock.png",
    className: "portfolio-card--sportz",
    number: "03",
  },
  {
    name: "Arjun Gupta",
    category: "CRICKET & ENTREPRENEURSHIP",
    href: "https://arjungupta.co.in/",
    image: "/full/arjungupta.png",
    className: "portfolio-card--arjun",
    number: "04",
  },
  {
    name: "Athletico Royaal",
    category: "APPAREL MANUFACTURING",
    href: "https://athleticoroyaal.com/",
    image: "/full/athleticoroyaal.png",
    className: "portfolio-card--athletico",
    number: "05",
  },
] as const;

const ventures = [
  {
    name: "A P Fans",
    image: fansLogo,
    href: undefined,
  },
  {
    name: "A R Stampings",
    image: stampingsLogo,
    href: "https://kragbuzzsports.com/a-r-stampings/",
  },
  {
    name: "Tip Top Paint Brushes",
    image: tipTopLogo,
    href: "https://kragbuzzsports.com/tip-top-paint-brushes/",
  },
  {
    name: "K B Communications",
    image: communicationsLogo,
    href: "https://kragbuzzsports.com/kb-communications/",
  },
  {
    name: "Anju Gupta’s Art & Craft Studio",
    image: studioLogo,
    href: "https://kragbuzzsports.com/anju-guptas-art-and-craft-studiohome/",
  },
  {
    name: "KragBuzz Group Management",
    image: groupManagementLogo,
    href: undefined,
  },
] as const;

const scaleFigures = [
  { value: "200+", label: "Direct & indirect employees" },
  { value: "10+", label: "Exporting countries" },
  { value: "50,000+", label: "Units manufactured every month" },
  { value: "100+", label: "Institutions catered globally" },
  { value: "25+", label: "Dealers within India" },
  { value: "100+", label: "Corporates catered globally" },
] as const;

type SiteNavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

const siteNavigation: SiteNavItem[] = [
  {
    label: "About us",
    children: [
      { label: "Management", href: "https://kragbuzzsports.com/team/" },
      { label: "Our Brands", href: "https://kragbuzzsports.com/what-we-do/" },
      { label: "Infrastructure", href: "https://kragbuzzsports.com/infrastructure/" },
      { label: "Mission & Vision", href: "https://kragbuzzsports.com/about-kragbuzz/#mission" },
    ],
  },
  { label: "Kragbuzz Retail", href: "https://kragbuzzsports.com/kragbuzz-retail/" },
  {
    label: "KragBuzz Sports",
    children: [
      { label: "About KragBuzz Sports", href: "https://kragbuzzsports.com/about-kragbuzz-sports/" },
      { label: "Product Category", href: "https://kragbuzzsports.com/product-category/" },
      { label: "Products", href: "https://kragbuzzsports.com/products/" },
      { label: "Corporate Merchandise", href: "https://kragbuzzsports.com/corporate-merchandise/" },
    ],
  },
  {
    label: "KragCaps",
    children: [
      { label: "Caps & Hats", href: "https://kragbuzzsports.com/kragcaps/" },
      { label: "Bag", href: "https://kragbuzzsports.com/bag/" },
    ],
  },
  { label: "KragFit", href: "https://kragbuzzsports.com/kragfit/" },
  { label: "SportzOclock", href: "https://sportzoclock.com/" },
  { label: "Sports Management", href: "https://kragbuzzsports.com/sports-management/" },
  {
    label: "Other Ventures",
    children: [
      { label: "KB Communications", href: "https://kragbuzzsports.com/kb-communications/" },
      { label: "A R Stampings", href: "https://kragbuzzsports.com/a-r-stampings/" },
      { label: "Tip Top Paint Brushes", href: "https://kragbuzzsports.com/tip-top-paint-brushes/" },
      {
        label: "Anju Gupta’s Art & Craft Studio",
        href: "https://kragbuzzsports.com/anju-guptas-art-and-craft-studiohome/",
      },
    ],
  },
  {
    label: "Foundation For Children",
    href: "https://kragbuzzsports.com/foundation-for-children/",
  },
];

const heroSlides = [
  {
    image: "/hero.png",
    mobileImage: "/herom.png",
    label: "Engineered for ambition",
    title: "Engineered for",
    accent: "ambition.",
    description:
      "A portfolio spanning sportswear, fitness, caps, sports media and more - brought together under the KragBuzz name.",
  },
  {
    image: "/hero1.png",
    mobileImage: "/hero1m.png",
    label: "Wear your ambition",
    title: "Wear your",
    accent: "ambition.",
    description:
      "Performance apparel built to move with you - from training days to the moments that matter.",
  },
  {
    image: "/hero2.png",
    mobileImage: "/hero2m.png",
    label: "Move with confidence",
    title: "Move with",
    accent: "confidence.",
    description:
      "Everyday essentials designed for comfort, confidence and the pace of modern life.",
  },
  {
    image: "/hero3.png",
    mobileImage: "/hero3m.png",
    label: "Built for the game",
    title: "Built for",
    accent: "the game.",
    description:
      "Cricket gear and caps engineered for players who take every inning seriously.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeSlide, heroPaused]);

  const currentSlide = heroSlides[activeSlide]!;

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="utility-bar">
        <div className="site-container utility-bar__inner">
          <div className="utility-bar__socials" aria-label="KragBuzz social media">
            <a href="https://www.facebook.com/kragbuzzsportswear/" aria-label="Facebook">
              <Facebook aria-hidden="true" />
            </a>
            <a href="https://twitter.com/kragbuzz/" aria-label="X">
              <X aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/company/kragbuzzsports" aria-label="LinkedIn">
              <Linkedin aria-hidden="true" />
            </a>
            <a href="https://www.youtube.com/channel/UCZSz8p48z6Xmxud2hOncA6g" aria-label="YouTube">
              <Youtube aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/kragbuzz/" aria-label="Instagram">
              <Instagram aria-hidden="true" />
            </a>
          </div>
          <div className="utility-bar__actions">
            <a href="https://customize.kragbuzz.in" target="_blank" rel="noreferrer">
              Customize
            </a>
            <a href="https://kragbuzz.in/brand-shop" target="_blank" rel="noreferrer">
              Brand Shop
            </a>
            <a href="tel:+919811960396">Call : +91 9811960396</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container site-header__inner">
          <a className="site-header__brand" href="#top" aria-label="KragBuzz home">
            <img src={kragbuzzLogo} alt="KragBuzz" />
          </a>

          <nav
            className={`site-header__nav${menuOpen ? " site-header__nav--open" : ""}`}
            id="site-navigation"
            aria-label="Main navigation"
          >
            {siteNavigation.map((item) =>
              item.children ? (
                <div className="site-nav__group" key={item.label}>
                  <button type="button" className="site-nav__link" aria-haspopup="true">
                    {item.label} <ChevronDown aria-hidden="true" />
                  </button>
                  <div className="site-nav__dropdown">
                    {item.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  className="site-nav__link"
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-none site-header__toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main id="main-content">
        <section
          className="hero"
          aria-labelledby="hero-title"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onFocusCapture={() => setHeroPaused(true)}
          onBlurCapture={() => setHeroPaused(false)}
        >
          <div className="hero__image" aria-hidden="true">
            {heroSlides.map((slide, index) => (
              <picture
                key={slide.image}
                className={index === activeSlide ? "is-active" : undefined}
              >
                <source media="(max-width: 850px)" srcSet={slide.mobileImage} />
                <img
                  src={slide.image}
                  alt=""
                  fetchPriority={index === 0 ? "high" : "low"}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </picture>
            ))}
          </div>
          <div className="site-container hero__inner">
            <div className="hero__copy">
              <h1 id="hero-title" className="hero__title">
                {currentSlide.title} <em>{currentSlide.accent}</em>
              </h1>
              <p className="hero__description">{currentSlide.description}</p>
              <div className="hero__actions">
                <Button
                  asChild
                  variant="default"
                  size="lg"
                  className="rounded-none site-button site-button--primary hero__cta"
                >
                  <a href="#brands">
                    Explore the portfolio <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="hero__pager" role="group" aria-label="Hero slides">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    className={`hero__pager-dot${index === activeSlide ? " is-active" : ""}`}
                    aria-label={`Show slide ${index + 1}: ${slide.label}`}
                    aria-current={index === activeSlide ? "true" : undefined}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
            </div>
            <div className="hero__caption">
              <span className="hero__caption-index">25+</span>
              <span>years of building<br />ambitious ideas</span>
            </div>
          </div>
          <div className="hero__edge-label" aria-hidden="true">KRAGBUZZ · INDIA</div>
        </section>

        <section className="highlights" id="highlights" aria-label="KragBuzz highlights">
          <div className="site-container highlights__grid">
            <a className="highlight" href="https://kragbuzzsports.com/contact-us/">
              <span className="highlight__number">01</span>
              <span className="highlight__symbol">ICC</span>
              <span className="highlight__copy">
                <strong>ICC Recognised</strong>
                <small>International Cricket Council recognised</small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="highlight" href="https://kragbuzzsports.com/contact-us/">
              <span className="highlight__number">02</span>
              <span className="highlight__symbol highlight__symbol--rupee">₹</span>
              <span className="highlight__copy">
                <strong>Made in India</strong>
                <small>Created and manufactured proudly in India</small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="highlight" href="https://kragbuzzsports.com/about-kragbuzz-sports/">
              <span className="highlight__number">03</span>
              <span className="highlight__symbol">KB</span>
              <span className="highlight__copy">
                <strong>KragBuzz Sports</strong>
                <small>One-stop solution to sportswear needs</small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="site-container">
            <div className="section-intro experience__intro">
              <div>
                <p className="eyebrow"><span className="eyebrow__rule" /> Experience at scale</p>
                <h2 className="section-title">Global leader.<br /><span>25 years in a row.</span></h2>
              </div>
              <p className="section-intro__body">
                Over the past 25 years, KragBuzz has continued to grow cautiously in mind and
                machine - striving to launch new products and services with the latest technology
                and the best possible platforms.
              </p>
            </div>
            <div className="stat-grid">
              {scaleFigures.map((figure) => (
                <div className="stat" key={figure.label}>
                  <strong>{figure.value}</strong>
                  <span>{figure.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="story section-pad" id="story">
          <div className="site-container story__grid">
            <div className="story__image-wrap">
              <img src={storyImage} alt="KragBuzz garment being branded during production" loading="lazy" />
              <span className="story__image-label">Made with purpose</span>
            </div>
            <div className="story__content">
              <p className="eyebrow"><span className="eyebrow__rule" /> Our story</p>
              <h2 className="section-title">A thoughtful team.<br /><span>An ambitious outlook.</span></h2>
              <p className="story__lead">
                We’re a thoughtful team of passionate individuals, thinkers, achievers, doers and
                learners - committed to realising ambitious ideas and redefining excellence as we
                expand our horizons globally.
              </p>
              <div className="mission-grid">
                <div>
                  <h3>Our mission</h3>
                  <p>
                    To build long-term partnerships with our customers and offer quality bespoke
                    products with unmatched customer service.
                  </p>
                </div>
                <div>
                  <h3>Our vision</h3>
                  <p>
                    To be our customers’ strategic partner, offering products and services with
                    excellence in a congenial and sustainable business environment.
                  </p>
                </div>
              </div>
              <a className="editorial-link" href="https://kragbuzzsports.com/about-kragbuzz/">
                More about KragBuzz <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="portfolio section-pad" id="brands">
          <div className="site-container">
            <div className="section-intro portfolio__intro">
              <div>
                <p className="eyebrow"><span className="eyebrow__rule" /> The brand portfolio</p>
                <h2 className="section-title">Different lanes.<br /><span>One bigger picture.</span></h2>
              </div>
              <p className="section-intro__body">
                From sportswear and retail to sports media, manufacturing and the people behind it
                all - five names shaping the KragBuzz story.
              </p>
            </div>

            <div className="portfolio-grid">
              {portfolio.map((brand) => (
                <a
                  className={`portfolio-card ${brand.className}`}
                  href={brand.href}
                  key={brand.name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Explore ${brand.name}`}
                >
                  <img
                    className="portfolio-card__image"
                    src={brand.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="portfolio-card__veil" aria-hidden="true" />
                  <span className="portfolio-card__body">
                    <span className="portfolio-card__identity">
                      <span>
                        <strong>{brand.name}</strong>
                        <small>{brand.category}</small>
                      </span>
                    </span>
                    <span className="portfolio-card__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="group-ventures" aria-label="Beyond the field - KragBuzz group ventures">
          <div className="venture-marquee">
            <div className="venture-marquee__track">
              {[0, 1].map((group) => (
                <div
                  className="venture-marquee__group"
                  key={group}
                  aria-hidden={group === 1 ? true : undefined}
                >
                  {ventures.map((venture) => {
                    const content = (
                      <span className="venture-mark__image">
                        <img src={venture.image} alt={venture.name} loading="lazy" />
                      </span>
                    );

                    return venture.href ? (
                      <a
                        className="venture-mark"
                        href={venture.href}
                        key={venture.name}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={group === 1 ? -1 : undefined}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="venture-mark" key={venture.name}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="contact-hub" id="contact" aria-labelledby="contact-title">
        <div className="site-container contact-hub__inner">
          <div className="contact-hub__main">
            <div className="contact-hub__intro">
              <p className="eyebrow"><span className="eyebrow__rule" /> Start a conversation</p>
              <h2 className="contact-hub__title" id="contact-title">
                Let’s make<br /><span>what’s next.</span>
              </h2>
              <p className="contact-hub__lead">
                For KragBuzz, its brands and ventures - tell us what you’re building and we’ll help
                you take it forward.
              </p>
              <form
                className="contact-hub__form"
                action="mailto:info@kragbuzz.com?subject=KragBuzz%20enquiry"
                method="post"
                encType="text/plain"
              >
                <label className="sr-only" htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                />
                <button type="submit">
                  Write to us <ArrowUpRight aria-hidden="true" />
                </button>
              </form>
              <div className="contact-hub__meta">
                <p>© 2026 KragBuzz Sports. All rights reserved.</p>
                <div>
                  <a href="#top">Back to top</a>
                  <a href="mailto:info@kragbuzz.com">Email us</a>
                </div>
              </div>
            </div>

            <div className="contact-hub__divider" aria-hidden="true">
              <span>
                <img src="kragbuzz-logo.png" alt="" width={20}/>
              </span>
            </div>

            <div className="contact-hub__details">
              <div className="contact-hub__column">
                <h3>Quick links</h3>
                <a href="#top">Home</a>
                <a href="#story">Our story</a>
                <a href="#experience">Experience</a>
                <a href="#brands">Our brands</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="contact-hub__column">
                <h3>Our brands</h3>
                <a href="https://kragbuzzsports.com/about-kragbuzz-sports/" target="_blank" rel="noreferrer">KragBuzz Sports</a>
                <a href="https://kragbuzzsports.com/kragcaps/" target="_blank" rel="noreferrer">KragCaps</a>
                <a href="https://kragbuzzsports.com/kragfit/" target="_blank" rel="noreferrer">KragFit</a>
                <a href="https://sportzoclock.com/" target="_blank" rel="noreferrer">SportzOclock</a>
                <a href="https://kragbuzzsports.com/kragbuzz-retail/" target="_blank" rel="noreferrer">KragBuzz Retail</a>
                <a href="https://kragbuzzsports.com/sports-management/" target="_blank" rel="noreferrer">Sports Management</a>
              </div>
              <div className="contact-hub__column">
                <h3>Direct contact</h3>
                <a className="contact-hub__contact" href="https://maps.google.com/?q=Plot+No-5A+New+Mandoli+Industrial+Area+New+Delhi+110093" target="_blank" rel="noreferrer">
                  <MapPin aria-hidden="true" />
                  <span>New Mandoli, New Delhi 110093</span>
                </a>
                <a className="contact-hub__contact" href="tel:+919811960396">
                  <Phone aria-hidden="true" />
                  <span>+91 9811960396</span>
                </a>
                <a className="contact-hub__contact" href="mailto:info@kragbuzz.com">
                  <Mail aria-hidden="true" />
                  <span>info@kragbuzz.com</span>
                </a>
                <h3 className="contact-hub__social-title">Follow us</h3>
                <div className="contact-hub__socials">
                  <a href="https://www.facebook.com/kragbuzzsportswear/" aria-label="KragBuzz on Facebook"><Facebook aria-hidden="true" /></a>
                  <a href="https://twitter.com/kragbuzz/" aria-label="KragBuzz on X"><X aria-hidden="true" /></a>
                  <a href="https://www.linkedin.com/company/kragbuzzsports" aria-label="KragBuzz on LinkedIn"><Linkedin aria-hidden="true" /></a>
                  <a href="https://www.youtube.com/channel/UCZSz8p48z6Xmxud2hOncA6g" aria-label="KragBuzz on YouTube"><Youtube aria-hidden="true" /></a>
                  {/* <a href="https://www.instagram.com/kragbuzz/" aria-label="KragBuzz on Instagram"><Instagram aria-hidden="true" /></a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-hub__watermark" aria-hidden="true">KRAGBUZZ</div>
      </footer>
    </div>
  );
}