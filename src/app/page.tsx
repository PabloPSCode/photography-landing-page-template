"use client";

import FadeContainer from "@/components/animations-and-loading/FadeContainer";
import RevealContainer from "@/components/animations-and-loading/RevealContainer";
import ZoomContainer from "@/components/animations-and-loading/ZoomContainer";
import Button from "@/components/buttons/Button";
import Footer, { type SocialRowProps } from "@/components/elements/Footer";
import { HeroSection } from "@/components/elements/HeroSection";
import LandingHeader from "@/components/elements/LandingHeader";
import { Section } from "@/components/elements/Section";
import TextAreaInput from "@/components/inputs/TextAreaInput";
import TextInput from "@/components/inputs/TextInput";
import Badge from "@/components/miscellaneous/Badge";
import CountUpMetric from "@/components/typography/CountUpMetric";
import Paragraph from "@/components/typography/Paragraph";
import Subtitle from "@/components/typography/Subtitle";
import Title from "@/components/typography/Title";
import { photographyLandingData } from "@/mocks/photography";
import {
  ArrowDownIcon,
  EnvelopeSimpleIcon,
  InstagramLogoIcon,
  MapPinIcon,
  PhoneIcon,
} from "@phosphor-icons/react";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const headerVars = {
  ["--color-foreground" as string]: "#f0ece5",
} as CSSProperties;

const footerVars = {
  ["--color-background" as string]: "#080807",
  ["--color-foreground" as string]: "#f0ece5",
  ["--color-bg-card" as string]: "#080807",
  ["--color-border-card" as string]: "rgba(201, 169, 110, 0.22)",
} as CSSProperties;

const contactFieldVars = {
  ["--color-foreground" as string]: "#c9a96e",
  ["--color-background" as string]: "rgba(255, 255, 255, 0.04)",
} as CSSProperties;

function scrollToSection(href: string) {
  if (typeof document === "undefined") return;

  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

function renderContactIcon(iconName: (typeof photographyLandingData.contact.details)[number]["icon"]) {
  if (iconName === "mail") {
    return <EnvelopeSimpleIcon size={16} weight="regular" />;
  }

  if (iconName === "phone") {
    return <PhoneIcon size={16} weight="regular" />;
  }

  if (iconName === "map") {
    return <MapPinIcon size={16} weight="regular" />;
  }

  return <InstagramLogoIcon size={16} weight="regular" />;
}

function SectionEyebrow({
  label,
  light = false,
  centered = false,
}: {
  label: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex items-center gap-3",
        centered && "justify-center text-center"
      )}
    >
      <span className="h-px w-10 bg-primary-500/80" />
      <Paragraph
        content={label}
        weight="bold"
        className={clsx(
          "!text-[10px] !uppercase !tracking-[0.4em]",
          light ? "!text-primary-400" : "!text-primary-600"
        )}
      />
      <span className="h-px w-10 bg-primary-500/80" />
    </div>
  );
}

function TestimonialStars({ count }: { count: number }) {
  return (
    <div className="mb-5 flex gap-1">
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className="text-sm text-primary-500">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      <LandingHeader.Root
        size="md"
        bordered={scrolled}
        sticky
        className={clsx(
          "transition-all duration-500",
          scrolled
            ? "!bg-[#1c1a16]/95 backdrop-blur-xl border-b border-primary-500/20"
            : "!bg-[#1c1a16]"
        )}
        style={headerVars}
      >
        <LandingHeader.Left className="gap-3">
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("#hero");
            }}
            className="flex flex-col text-left no-underline"
          >
            <Title
              content={photographyLandingData.brand.name}
              element="h2"
              weight="light"
              className="!font-light !text-[22px] !leading-none !tracking-[0.14em] !text-[#f0ece5]"
            />
            <Paragraph
              content={photographyLandingData.brand.label}
              weight="bold"
              className="mt-1 !text-[8px] !uppercase !tracking-[0.45em] !text-primary-500"
            />
          </a>
        </LandingHeader.Left>

        <LandingHeader.Center>
          <LandingHeader.Nav className="justify-center gap-8">
            {photographyLandingData.navigation.map((item) => (
              <LandingHeader.Nav.Item
                key={item.href}
                href={item.href}
                onClick={() => {
                  setMobileOpen(false);
                  scrollToSection(item.href);
                }}
              >
                {item.label}
              </LandingHeader.Nav.Item>
            ))}
          </LandingHeader.Nav>
        </LandingHeader.Center>

        <LandingHeader.Right className="gap-3">
          <LandingHeader.MobileMenuToggle
            open={mobileOpen}
            onToggle={setMobileOpen as never}
            className="text-[#f0ece5]"
          />

          <LandingHeader.MobileMenuPanel
            open={mobileOpen}
            cta={
              <div className="flex justify-center">
                <LandingHeader.CTA
                  label="Agendar"
                  className="!rounded-none !bg-primary-500 !px-5 !py-3 !text-[#0c0b09]"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollToSection("#contato");
                  }}
                />
              </div>
            }
          >
            {photographyLandingData.navigation.map((item) => (
              <LandingHeader.Nav.Item
                key={`mobile-${item.href}`}
                href={item.href}
                onClick={() => {
                  setMobileOpen(false);
                  scrollToSection(item.href);
                }}
              >
                {item.label}
              </LandingHeader.Nav.Item>
            ))}
          </LandingHeader.MobileMenuPanel>

          <LandingHeader.CTA
            label="Agendar"
            className="hidden !rounded-none !bg-primary-500 !px-5 !py-3 !text-[#0c0b09] md:inline-flex"
            onClick={() => scrollToSection("#contato")}
          />
        </LandingHeader.Right>
      </LandingHeader.Root>

      <main className="flex flex-col">
        <div id="hero">
          <HeroSection
            size="full"
            backgroundImageLocalPath={photographyLandingData.hero.backgroundImage}
            sectionClassName="relative !min-h-screen !justify-center !overflow-hidden !bg-[#0c0b09] !px-6 !py-28 sm:!px-10"
          >
            <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(12,11,9,0.72)_0%,rgba(12,11,9,0.38)_50%,rgba(12,11,9,0.78)_100%)]" />

            <FadeContainer once className="relative z-10 flex max-w-4xl flex-col items-center text-center">
              <SectionEyebrow
                label={photographyLandingData.hero.eyebrow}
                light
                centered
              />

              <div className="mt-8">
                <Title
                  content={photographyLandingData.hero.titleLines[0]}
                  element="h1"
                  weight="light"
                  className="!font-light !text-[clamp(44px,7vw,82px)] !leading-[1.05] !tracking-[0.03em] !text-[#f0ece5]"
                />
                <Title
                  content={photographyLandingData.hero.titleLines[1]}
                  element="h1"
                  weight="light"
                  className="!font-light italic !text-[clamp(44px,7vw,82px)] !leading-[1.05] !tracking-[0.03em] !text-[#f0ece5]"
                />
              </div>

              <Paragraph
                content={photographyLandingData.hero.description}
                className="mt-8 max-w-2xl !text-[13px] sm:!text-[15px] !leading-[1.9] !tracking-[0.06em] !text-[#f0ece5]/80"
              />

              <div className="mt-11 flex flex-wrap justify-center gap-4">
                <Button
                  label={photographyLandingData.hero.primaryCta.label}
                  onClick={() =>
                    scrollToSection(photographyLandingData.hero.primaryCta.href)
                  }
                  className="!rounded-none !border !border-primary-500 !bg-primary-500 !px-8 !py-4 !uppercase !tracking-[0.3em] !text-[#0c0b09]"
                />
                <Button
                  label={photographyLandingData.hero.secondaryCta.label}
                  variant="outlined"
                  onClick={() =>
                    scrollToSection(
                      photographyLandingData.hero.secondaryCta.href
                    )
                  }
                  className="!rounded-none !border-[#f0ece5]/30 !bg-transparent !px-8 !py-4 !uppercase !tracking-[0.3em] !text-[#f0ece5] hover:!border-primary-500 hover:!bg-transparent hover:!text-primary-500"
                />
              </div>
            </FadeContainer>

            <button
              type="button"
              onClick={() => scrollToSection("#sobre")}
              className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 bg-transparent text-[#f0ece5]"
            >
              <Paragraph
                content={photographyLandingData.hero.scrollHint}
                className="!text-[9px] !uppercase !tracking-[0.35em] !text-[#f0ece5]/65"
              />
              <ArrowDownIcon size={14} className="text-primary-500" />
              <span className="h-10 w-px bg-gradient-to-b from-primary-500 to-transparent" />
            </button>
          </HeroSection>
        </div>

        <div id="sobre">
          <Section
            size="full"
            sectionClassName="!bg-background !px-0 !py-24 sm:!py-28"
          >
            <div className="mx-auto grid w-full max-w-7xl gap-16 px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <ZoomContainer once className="relative">
                <div className="absolute inset-6 -z-10 border border-primary-500/25" />
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={photographyLandingData.about.image}
                    alt="Damille Barros - fotógrafa"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="absolute bottom-0 right-0 translate-x-4 translate-y-4 bg-[#0c0b09] px-6 py-5 text-center shadow-2xl">
                  <CountUpMetric
                    value={photographyLandingData.about.badgeValue}
                    element="h3"
                    weight="light"
                    className="!font-light !text-4xl !leading-none !text-primary-500"
                  />
                  <Paragraph
                    content={photographyLandingData.about.badgeLabel}
                    weight="bold"
                    className="mt-1 !text-[8px] !uppercase !tracking-[0.35em] !text-[#f0ece5]/80"
                  />
                </div>
              </ZoomContainer>

              <RevealContainer once className="flex flex-col items-start">
                <SectionEyebrow label={photographyLandingData.about.eyebrow} />

                <Title
                  content={photographyLandingData.about.title}
                  element="h2"
                  weight="regular"
                  className="mt-6 !text-[clamp(34px,4vw,48px)] !leading-[1.1] !tracking-[0.01em] !text-foreground"
                />
                <Subtitle
                  content={photographyLandingData.about.subtitle}
                  element="h3"
                  weight="light"
                  className="mt-2 italic !text-[clamp(20px,2.4vw,26px)] !text-foreground/55"
                />

                <span className="mt-8 h-px w-12 bg-primary-500" />

                <div className="mt-8 space-y-5">
                  {photographyLandingData.about.paragraphs.map((paragraph) => (
                    <Paragraph
                      key={paragraph}
                      content={paragraph}
                      className="!text-[15px] !leading-[1.9] !text-foreground/65"
                    />
                  ))}
                </div>

                <div className="mt-10 grid w-full grid-cols-2 gap-y-6 border-t border-primary-500/20 pt-8 sm:grid-cols-4">
                  {photographyLandingData.about.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={clsx(
                        "px-2 text-center",
                        index < photographyLandingData.about.stats.length - 1 &&
                          "sm:border-r sm:border-primary-500/20"
                      )}
                    >
                      <CountUpMetric
                        value={stat.value}
                        element="h3"
                        weight="regular"
                        className="!text-[30px] !leading-none !text-primary-600"
                      />
                      <Paragraph
                        content={stat.label}
                        className="mt-2 !text-[10px] !uppercase !tracking-[0.24em] !text-foreground/55"
                      />
                    </div>
                  ))}
                </div>
              </RevealContainer>
            </div>
          </Section>
        </div>

        <div id="portfolio">
          <Section
            size="full"
            sectionClassName="!bg-[#0c0b09] !px-0 !py-24 sm:!py-28"
          >
            <RevealContainer once className="mx-auto flex w-full max-w-4xl flex-col items-center px-8 text-center">
              <SectionEyebrow
                label={photographyLandingData.gallery.eyebrow}
                light
                centered
              />

              <Title
                content={photographyLandingData.gallery.title}
                element="h2"
                weight="light"
                className="mt-5 !font-light !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.02em] !text-[#f0ece5]"
              />
              <Title
                content={photographyLandingData.gallery.accent}
                element="h2"
                weight="light"
                className="!font-light italic !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.02em] !text-[#f0ece5]"
              />

              <Paragraph
                content={photographyLandingData.gallery.description}
                className="mt-5 max-w-xl !text-[14px] !leading-[1.9] !tracking-[0.05em] !text-[#f0ece5]/60"
              />
            </RevealContainer>

            <div className="mx-auto mt-14 grid w-full max-w-7xl gap-3 px-8 md:grid-cols-2 xl:grid-cols-3">
              {photographyLandingData.gallery.images.map((image, index) => (
                <ZoomContainer
                  key={image.id}
                  once
                  delay={index}
                  className={clsx("group relative overflow-hidden", image.aspectClass)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-[#0c0b09]/0 transition-colors duration-300 group-hover:bg-[#0c0b09]/65">
                    <div className="translate-y-3 border border-primary-500 px-5 py-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Paragraph
                        content="Ver Foto"
                        weight="bold"
                        className="!text-[9px] !uppercase !tracking-[0.34em] !text-primary-500"
                      />
                    </div>
                  </div>
                </ZoomContainer>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => scrollToSection("#contato")}
                className="border-b border-primary-500 pb-1 text-[10px] font-bold uppercase tracking-[0.32em] text-primary-500 transition-all duration-300 hover:tracking-[0.4em]"
              >
                Solicitar galeria completa
              </button>
            </div>
          </Section>
        </div>

        <Section
          size="full"
          backgroundImageLocalPath={photographyLandingData.featuredBanner.image}
          sectionClassName="relative !min-h-[460px] !justify-center !overflow-hidden !bg-[#0c0b09] !px-8 !py-24"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(12,11,9,0.45)_0%,rgba(12,11,9,0.6)_100%)]" />

          <RevealContainer once className="relative z-10 flex max-w-3xl flex-col items-center text-center">
            <Paragraph
              content={photographyLandingData.featuredBanner.eyebrow}
              weight="bold"
              className="!text-[10px] !uppercase !tracking-[0.45em] !text-primary-500"
            />

            <Title
              content={photographyLandingData.featuredBanner.title}
              element="h2"
              weight="light"
              className="mt-4 !font-light !text-[clamp(32px,5vw,60px)] !leading-[1.12] !tracking-[0.03em] !text-[#f0ece5]"
            />
            <Title
              content={photographyLandingData.featuredBanner.accent}
              element="h2"
              weight="light"
              className="!font-light italic !text-[clamp(32px,5vw,60px)] !leading-[1.12] !tracking-[0.03em] !text-primary-500"
            />

            <span className="mt-6 h-px w-14 bg-primary-500/80" />

            <Paragraph
              content={photographyLandingData.featuredBanner.meta}
              className="mt-6 !text-[13px] !tracking-[0.07em] !text-[#f0ece5]/75"
            />
          </RevealContainer>
        </Section>

        <div id="servicos">
          <Section
            size="full"
            sectionClassName="!bg-background !px-0 !py-24 sm:!py-28"
          >
            <RevealContainer once className="mx-auto flex w-full max-w-4xl flex-col items-center px-8 text-center">
              <SectionEyebrow
                label={photographyLandingData.services.eyebrow}
                centered
              />

              <Title
                content={photographyLandingData.services.title}
                element="h2"
                weight="regular"
                className="mt-5 !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.01em] !text-foreground"
              />
              <Title
                content={photographyLandingData.services.accent}
                element="h2"
                weight="light"
                className="!font-light italic !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.01em] !text-foreground"
              />

              <Paragraph
                content={photographyLandingData.services.description}
                className="mt-5 max-w-2xl !text-[14px] !leading-[1.9] !text-foreground/60"
              />
            </RevealContainer>

            <div className="mx-auto mt-16 grid w-full max-w-7xl gap-6 px-8 lg:grid-cols-3">
              {photographyLandingData.services.items.map((service, index) => (
                <RevealContainer key={service.id} once delay={index}>
                  <article className="relative flex h-full flex-col overflow-hidden border border-primary-500/20 bg-[#141210]">
                    {service.featured && (
                      <div className="absolute right-5 top-5 z-10">
                        <Badge
                          text="Mais Popular"
                          size="small"
                          className="!rounded-none !bg-primary-500 !text-[#0c0b09]"
                        />
                      </div>
                    )}

                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover brightness-90 transition-transform duration-700 hover:scale-105"
                      />
                      <span className="absolute bottom-5 left-5 text-[11px] font-light tracking-[0.3em] text-primary-500">
                        {service.label}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-7 py-8">
                      <Paragraph
                        content={service.subtitle}
                        weight="bold"
                        className="!text-[9px] !uppercase !tracking-[0.32em] !text-primary-500"
                      />
                      <Title
                        content={service.title}
                        element="h3"
                        weight="regular"
                        className="mt-3 !text-[28px] !tracking-[0.02em] !text-[#f0ece5]"
                      />

                      <span className="my-5 h-px w-full bg-primary-500/20" />

                      <Paragraph
                        content={service.description}
                        className="!text-[13px] !leading-[1.85] !text-[#b5a897]"
                      />

                      <ul className="mt-6 space-y-3 border-y border-primary-500/20 py-5">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 border-b border-primary-500/20 pb-3 text-[12px] text-[#b5a897] last:border-b-0 last:pb-0"
                          >
                            <span className="text-primary-500">–</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Paragraph
                        content={service.price}
                        className="mt-6 italic !text-[18px] !text-primary-500"
                      />

                      <Button
                        label="Solicitar Orçamento"
                        type="button"
                        variant={service.featured ? "filled" : "outlined"}
                        onClick={() => scrollToSection("#contato")}
                        className={clsx(
                          "mt-6 !w-full !rounded-none !px-5 !py-4 !uppercase !tracking-[0.3em]",
                          service.featured
                            ? "!bg-primary-500 !text-[#0c0b09]"
                            : "!border-primary-500 !bg-transparent !text-primary-500 hover:!bg-primary-500 hover:!text-[#0c0b09]"
                        )}
                      />
                    </div>
                  </article>
                </RevealContainer>
              ))}
            </div>
          </Section>
        </div>

        <div id="depoimentos">
          <Section
            size="full"
            sectionClassName="!bg-background !px-0 !py-24 sm:!py-28"
          >
            <RevealContainer once className="mx-auto flex w-full max-w-4xl flex-col items-center px-8 text-center">
              <SectionEyebrow
                label={photographyLandingData.testimonials.eyebrow}
                centered
              />

              <Title
                content={photographyLandingData.testimonials.title}
                element="h2"
                weight="regular"
                className="mt-5 !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.01em] !text-foreground"
              />
              <Title
                content={photographyLandingData.testimonials.accent}
                element="h2"
                weight="light"
                className="!font-light italic !text-[clamp(32px,4vw,50px)] !leading-[1.15] !tracking-[0.01em] !text-foreground/60"
              />

              <Paragraph
                content={photographyLandingData.testimonials.description}
                className="mt-5 max-w-xl !text-[14px] !leading-[1.9] !text-foreground/60"
              />
            </RevealContainer>

            <div className="mx-auto mt-16 grid w-full max-w-7xl gap-6 px-8 lg:grid-cols-3">
              {photographyLandingData.testimonials.items.map((testimonial, index) => (
                <FadeContainer key={testimonial.id} once delay={index}>
                  <article className="relative flex h-full flex-col border-t-[3px] border-primary-500 bg-white px-9 py-10 shadow-[0_4px_32px_rgba(0,0,0,0.07)]">
                    <span className="pointer-events-none absolute right-7 top-5 select-none text-[80px] font-light leading-none text-[#ece8e1]">
                      "
                    </span>

                    <TestimonialStars count={testimonial.stars} />

                    <Paragraph
                      content={`"${testimonial.quote}"`}
                      className="!text-[17px] italic !leading-[1.8] !text-foreground/85"
                    />

                    <div className="mt-8 flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-500 text-lg text-[#0c0b09]">
                        {testimonial.initial}
                      </div>
                      <div className="text-left">
                        <Paragraph
                          content={testimonial.name}
                          weight="bold"
                          className="!text-[13px] !tracking-[0.04em] !text-foreground"
                        />
                        <Paragraph
                          content={testimonial.detail}
                          className="!text-[11px] !tracking-[0.06em] !text-foreground/55"
                        />
                      </div>
                    </div>
                  </article>
                </FadeContainer>
              ))}
            </div>

            <div className="mx-auto mt-16 flex w-full max-w-5xl flex-wrap items-center justify-center gap-10 border-t border-primary-500/20 px-8 pt-10">
              {photographyLandingData.testimonials.trustItems.map((item) => (
                <div key={item.label} className="text-center">
                  <CountUpMetric
                    value={item.value}
                    element="h3"
                    weight="regular"
                    className="!text-[28px] !text-primary-600"
                  />
                  <Paragraph
                    content={item.label}
                    className="mt-1 !text-[10px] !uppercase !tracking-[0.18em] !text-foreground/50"
                  />
                </div>
              ))}
            </div>
          </Section>
        </div>

        <div id="contato">
          <Section
            size="full"
            sectionClassName="relative !overflow-hidden !bg-[#0c0b09] !px-0 !py-24 sm:!py-28"
          >
            <div
              className="absolute inset-y-0 right-0 hidden w-[42%] bg-cover bg-center opacity-20 lg:block"
              style={{
                backgroundImage: `url(${photographyLandingData.contact.backgroundImage})`,
              }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0b09_55%,transparent_100%)]" />

            <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 px-8 lg:grid-cols-2">
              <RevealContainer once className="flex flex-col items-start">
                <SectionEyebrow
                  label={photographyLandingData.contact.eyebrow}
                  light
                />

                <Title
                  content={photographyLandingData.contact.title}
                  element="h2"
                  weight="light"
                  className="mt-6 !font-light !text-[clamp(34px,4vw,52px)] !leading-[1.08] !tracking-[0.02em] !text-[#f0ece5]"
                />
                <Title
                  content={photographyLandingData.contact.accent}
                  element="h2"
                  weight="light"
                  className="!font-light italic !text-[clamp(34px,4vw,52px)] !leading-[1.08] !tracking-[0.02em] !text-primary-500"
                />

                <span className="mt-7 h-px w-12 bg-primary-500/35" />

                <Paragraph
                  content={photographyLandingData.contact.description}
                  className="mt-7 max-w-md !text-[14px] !leading-[1.85] !text-[#f0ece5]/70"
                />

                <div className="mt-11 flex w-full max-w-md flex-col gap-5">
                  {photographyLandingData.contact.details.map((detail) => (
                    <div key={detail.text} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center border border-primary-500/30 text-primary-500">
                        {renderContactIcon(detail.icon)}
                      </div>
                      <Paragraph
                        content={detail.text}
                        className="!text-[13px] !tracking-[0.03em] !text-[#f0ece5]/75"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-12 border border-primary-500/25 bg-primary-500/[0.06] px-7 py-6">
                  <Paragraph
                    content={`"${photographyLandingData.contact.note.quote}"`}
                    className="!text-[17px] italic !leading-[1.7] !text-[#f0ece5]/90"
                  />
                  <Paragraph
                    content={photographyLandingData.contact.note.author}
                    weight="bold"
                    className="mt-3 !text-[10px] !uppercase !tracking-[0.22em] !text-primary-500"
                  />
                </div>
              </RevealContainer>

              <FadeContainer once className="w-full">
                <div className="grid gap-5 photography-contact-form">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div style={contactFieldVars}>
                      <TextInput
                        id="contact-name"
                        label="Nome"
                        placeholder="Seu nome"
                        containerClassName="w-full"
                        className="!mt-2 !border-primary-500/20 !bg-white/5 !px-4 !py-3 !text-[#f0ece5] placeholder:!text-[#f0ece5]/45 focus:!border-primary-500 focus:!ring-primary-500/20"
                      />
                    </div>
                    <div style={contactFieldVars}>
                      <TextInput
                        id="contact-email"
                        label="E-mail"
                        type="email"
                        placeholder="seu@email.com"
                        containerClassName="w-full"
                        className="!mt-2 !border-primary-500/20 !bg-white/5 !px-4 !py-3 !text-[#f0ece5] placeholder:!text-[#f0ece5]/45 focus:!border-primary-500 focus:!ring-primary-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div style={contactFieldVars}>
                      <TextInput
                        id="contact-phone"
                        label="Telefone"
                        placeholder="(11) 99999-0000"
                        containerClassName="w-full"
                        className="!mt-2 !border-primary-500/20 !bg-white/5 !px-4 !py-3 !text-[#f0ece5] placeholder:!text-[#f0ece5]/45 focus:!border-primary-500 focus:!ring-primary-500/20"
                      />
                    </div>
                    <div style={contactFieldVars}>
                      <TextInput
                        id="contact-date"
                        label="Data do Evento"
                        type="date"
                        containerClassName="w-full"
                        className="!mt-2 !border-primary-500/20 !bg-white/5 !px-4 !py-3 !text-[#f0ece5] focus:!border-primary-500 focus:!ring-primary-500/20"
                      />
                    </div>
                  </div>

                  <div style={contactFieldVars} className="w-full">
                    <Paragraph
                      content="Tipo de Serviço"
                      weight="bold"
                      className="!text-[10px] !uppercase !tracking-[0.3em] !text-primary-500"
                    />
                    <select
                      defaultValue=""
                      className="mt-2 w-full border border-primary-500/20 bg-white/5 px-4 py-[14px] text-sm text-[#f0ece5] outline-none transition focus:border-primary-500"
                    >
                      <option value="" disabled className="bg-[#0c0b09]">
                        Selecione um serviço
                      </option>
                      {photographyLandingData.contact.serviceOptions.map(
                        (option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#0c0b09]"
                          >
                            {option}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div style={contactFieldVars}>
                    <TextAreaInput
                      id="contact-message"
                      label="Mensagem"
                      placeholder="Conte-me um pouco sobre o seu evento..."
                      maxTextLength={500}
                      currentTextLength={0}
                      showTextLength={false}
                      containerClassName="w-full"
                      className="!mt-2 !min-h-[120px] !resize-none !border-primary-500/20 !bg-white/5 !px-4 !py-3 !text-[#f0ece5] placeholder:!text-[#f0ece5]/45 focus:!border-primary-500 focus:!ring-primary-500/20"
                    />
                  </div>

                  <Button
                    label="Enviar Mensagem"
                    type="button"
                    className="!mt-2 !w-full !rounded-none !border !border-primary-500 !bg-primary-500 !px-6 !py-4 !uppercase !tracking-[0.32em] !text-[#0c0b09]"
                  />

                  <Paragraph
                    content={photographyLandingData.contact.responseTime}
                    className="!text-center !text-[11px] !tracking-[0.04em] !text-[#f0ece5]/45"
                  />
                </div>
              </FadeContainer>
            </div>
          </Section>
        </div>
      </main>

      <Footer.Root
        bordered={false}
        style={footerVars}
        className="!border-primary-500/20"
      >
        <Footer.Top
          columns={4}
          className="!gap-10 !py-20"
        >
          <Footer.Column className="sm:items-start">
            <Title
              content={photographyLandingData.brand.name}
              element="h3"
              weight="light"
              className="!font-light !text-[20px] !tracking-[0.15em] !text-[#f0ece5]"
            />
            <Paragraph
              content={photographyLandingData.brand.label}
              weight="bold"
              className="mt-1 !text-[8px] !uppercase !tracking-[0.45em] !text-primary-500"
            />
            <Paragraph
              content={photographyLandingData.footer.description}
              className="mt-5 max-w-xs !text-[14px] !leading-[1.85] !text-[#f0ece5]/65"
            />
          </Footer.Column>

          <Footer.Column
            title="Navegação"
            items={[...photographyLandingData.footer.navigationLinks]}
          />
          <Footer.Column
            title="Serviços"
            items={[...photographyLandingData.footer.serviceLinks]}
          />
          <Footer.Column title="Contato">
            <div className="flex flex-col gap-3">
              {photographyLandingData.footer.contactLines.map((line) => (
                <Paragraph
                  key={line}
                  content={line}
                  className="!text-[12px] !tracking-[0.03em] !text-[#f0ece5]/55"
                />
              ))}
            </div>
          </Footer.Column>
        </Footer.Top>

        <Footer.SocialRow
          items={[...photographyLandingData.footer.socials] as SocialRowProps["items"]}
          className="!border-y !border-primary-500/20 !bg-[#0f0e0d]"
          iconsClassName="!text-[#f0ece5]/70 hover:!text-primary-500"
          title="Acompanhe meu trabalho"
        />

        <Footer.Bottom className="!border-t-0">
          <div className="flex w-full flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <Paragraph
              content={photographyLandingData.footer.copyright}
              className="!text-[11px] !tracking-[0.06em] !text-[#f0ece5]/35"
            />
            <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-end">
              {photographyLandingData.footer.bottomLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] tracking-[0.06em] text-[#f0ece5]/35 transition-colors duration-300 hover:text-primary-500"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </Footer.Bottom>
      </Footer.Root>
    </div>
  );
}
