"use client";

/**
 * The morphing nav.
 * Every motion here tells the visitor something:
 *  - the light pill slides to the link under the pointer (where you are about to go)
 *  - the bar opens into a preview of that page, and the preview slides in the direction you moved
 *  - the logo's star turns into a house on hover (it takes you home)
 *  - the CTA turns into "pick a time" and a call button slides out (two ways to book)
 *  - scrolling down shrinks the bar to the logo, the current page and the CTA; hovering opens it again
 *  - on a phone the menu button turns into a close cross while the bar opens into the menu
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/data";
import { AnimateIcon, ArrowRight, BrandStar } from "@/components/icons";
import { House } from "@/components/animate-ui/icons/house";
import { Calendar } from "@/components/animate-ui/icons/calendar";
import { Phone } from "@/components/animate-ui/icons/phone";
import { Menu } from "@/components/animate-ui/icons/menu";

type Item = { href: string; label: string; panel: React.ReactNode };

const img = (id: string, w = 600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const Arrow = () => <ArrowRight size={14} />;

const items: Item[] = [
  {
    href: "/services",
    label: "Services",
    panel: (
      <div className="mn-p mn-p-services">
        <div className="mn-list">
          {[
            ["Repairs & diagnostics", "U.S.-spec cars, trucks, SUVs"],
            ["Inspections & testing", "Checked before you collect"],
            ["Towing", "We bring it to the shop"],
            ["German paperwork", "Registration & deregistration"],
          ].map(([t, s]) => (
            <Link key={t} href="/services" className="mn-li">
              <b>{t}</b>
              <span>{s}</span>
            </Link>
          ))}
        </div>
        <AnimateIcon animateOnHover asChild><Link href="/services" className="mn-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("photo-1723099971299-3789db53604c")} alt="" />
          <span className="mn-card-t">All six services <Arrow /></span>
        </Link></AnimateIcon>
      </div>
    ),
  },
  {
    href: "/sell",
    label: "Sell your car",
    panel: (
      <div className="mn-p mn-p-sell">
        <div>
          <p className="mn-big">Leaving on PCS?</p>
          <p className="mn-sub">A free offer for your U.S.-spec car, in almost any condition.</p>
        </div>
        <ol className="mn-steps">
          <li><i>1</i>Tell us about the car</li>
          <li><i>2</i>Get a quick offer</li>
          <li><i>3</i>We handle paperwork &amp; towing</li>
        </ol>
        <AnimateIcon animateOnHover asChild><Link href="/sell" className="mn-go">Get my free offer <Arrow /></Link></AnimateIcon>
      </div>
    ),
  },
  {
    href: "/reviews",
    label: "Reviews",
    panel: (
      <div className="mn-p mn-p-reviews">
        <p className="mn-num">#1</p>
        <div>
          <p className="mn-big">Voted best auto repair shop</p>
          <p className="mn-sub">by the U.S. military community in Stuttgart, 2021.</p>
        </div>
        <div className="mn-row">
          <AnimateIcon animateOnHover asChild><Link href="/reviews" className="mn-go">Read reviews <Arrow /></Link></AnimateIcon>
          <a href={site.googleReviews} target="_blank" rel="noopener noreferrer" className="mn-ghost">On Google</a>
        </div>
      </div>
    ),
  },
  {
    href: "/about",
    label: "About",
    panel: (
      <div className="mn-p mn-p-about">
        <AnimateIcon animateOnHover asChild><Link href="/about" className="mn-card mn-card-tall">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("photo-1676018366904-c083ed678e60")} alt="" />
          <span className="mn-card-t">Meet Dom <Arrow /></span>
        </Link></AnimateIcon>
        <div className="mn-about-t">
          <p className="mn-big">American owned. Military raised.</p>
          <p className="mn-sub">Grew up a military brat in Hanau, worked at the AAFES Auto Exchange, then opened his own shop.</p>
          <div className="mn-years"><span>2008</span><span>2020</span><span>2021</span></div>
        </div>
      </div>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    panel: (
      <div className="mn-p mn-p-contact">
        <a href={site.phoneHref} className="mn-li"><span>Front desk</span><b>{site.phone}</b></a>
        <a href={site.whatsappHref} className="mn-li"><span>WhatsApp</span><b>{site.whatsapp}</b></a>
        <Link href="/contact" className="mn-li"><span>Visit</span><b>{site.street}, Weil im Schönbuch</b></Link>
        <Link href="/admin" className="mn-li mn-li-dim"><span>Staff</span><b>Admin dashboard</b></Link>
      </div>
    ),
  },
];

const spring = { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.8 };

export default function Nav() {
  const pathname = usePathname();
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const [inside, setInside] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);
  const [logoHover, setLogoHover] = useState(false);
  const [mobile, setMobile] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prev = useRef<number | null>(null);
  const quietUntil = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setHover(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openPanel = (i: number) => {
    // right after the compact bar expands, links slide under a still pointer; don't treat that as intent
    if (Date.now() < quietUntil.current) return;
    if (closeT.current) clearTimeout(closeT.current);
    setDir(prev.current === null ? 1 : i >= prev.current ? 1 : -1);
    prev.current = i;
    setHover(i);
    setOpen(i);
  };
  const scheduleClose = () => {
    if (closeT.current) clearTimeout(closeT.current);
    closeT.current = setTimeout(() => {
      setOpen(null);
      setHover(null);
      prev.current = null;
    }, 140);
  };

  const current = items.find((it) => pathname === it.href);
  const compact = scrolled && !inside && open === null && !mobile;
  const expanded = open !== null || mobile;

  return (
    <MotionConfig transition={spring} reducedMotion="user">
      <div className="mn-wrap">
        <motion.div
          layout
          className={`mn-shell${expanded ? " is-open" : ""}`}
          style={{ borderRadius: expanded ? 32 : 44 }}
          onMouseEnter={() => {
            if (compact) quietUntil.current = Date.now() + 450;
            setInside(true);
          }}
          onMouseLeave={() => {
            setInside(false);
            scheduleClose();
          }}
        >
          <div className="mn-bar">
            {/* logo: star -> house on hover */}
            <motion.div layout="position">
              <Link
                href="/"
                className="mn-logo"
                aria-label="Military Car Service, home"
                onMouseEnter={() => setLogoHover(true)}
                onMouseLeave={() => setLogoHover(false)}
                onFocus={() => setLogoHover(true)}
                onBlur={() => setLogoHover(false)}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {logoHover && pathname !== "/" ? (
                    <motion.span key="home" className="mn-logo-i"
                      initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.4, opacity: 0 }} aria-hidden="true">
                      <House size={24} animate />
                    </motion.span>
                  ) : (
                    <motion.span key="star" className="mn-logo-i"
                      initial={{ rotate: 90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: -90, scale: 0.4, opacity: 0 }} aria-hidden="true">
                      <BrandStar size={24} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            {/* compact: show where you are */}
            <AnimatePresence initial={false} mode="popLayout">
              {compact && (
                <motion.span
                  key="where"
                  className="mn-where"
                  initial={{ opacity: 0, filter: "blur(6px)", x: -8 }}
                  animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
                  exit={{ opacity: 0, filter: "blur(6px)", x: -8 }}
                >
                  {current ? current.label : pathname === "/" ? "Military Car Service" : pathname.replace("/", "").replace(/^\w/, (c) => c.toUpperCase())}
                </motion.span>
              )}
            </AnimatePresence>

            {/* links */}
            <AnimatePresence initial={false} mode="popLayout">
              {!compact && (
                <motion.nav
                  key="links"
                  className="mn-links"
                  aria-label="Main"
                  initial={{ opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(8px)" }}
                >
                  <LayoutGroup id="mn-links">
                    {items.map((it, i) => {
                      const on = hover === i || (hover === null && pathname === it.href);
                      return (
                        <Link
                          key={it.href}
                          href={it.href}
                          className={`mn-link${on ? " on" : ""}`}
                          aria-current={pathname === it.href ? "page" : undefined}
                          aria-expanded={open === i}
                          onMouseEnter={() => openPanel(i)}
                          onFocus={() => openPanel(i)}
                        >
                          {on && <motion.span layoutId="mn-hl" className="mn-hl" />}
                          <span className="mn-link-t">{it.label}</span>
                        </Link>
                      );
                    })}
                  </LayoutGroup>
                </motion.nav>
              )}
            </AnimatePresence>

            {/* CTA: splits into "pick a time" + call */}
            <motion.div layout="position" className="mn-cta-wrap" onMouseEnter={() => setCtaHover(true)} onMouseLeave={() => setCtaHover(false)}>
              <motion.div layout className="mn-cta-row">
                <Link href="/book" className="mn-cta" onFocus={() => setCtaHover(true)} onBlur={() => setCtaHover(false)}>
                  <AnimatePresence initial={false} mode="popLayout">
                    {ctaHover ? (
                      <motion.span key="b" className="mn-cta-t" initial={{ y: 18, opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}>
                        <Calendar size={17} animate />
                        Pick a time
                      </motion.span>
                    ) : (
                      <motion.span key="a" className="mn-cta-t" initial={{ y: 18, opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}>
                        Book a service
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
                <AnimatePresence initial={false}>
                  {ctaHover && (
                    <motion.a
                      key="call"
                      href={site.phoneHref}
                      className="mn-call"
                      aria-label={`Call the shop, ${site.phone}`}
                      initial={{ width: 0, opacity: 0, scale: 0.6, marginLeft: 0 }}
                      animate={{ width: 56, opacity: 1, scale: 1, marginLeft: 8 }}
                      exit={{ width: 0, opacity: 0, scale: 0.6, marginLeft: 0 }}
                    >
                      <Phone size={18} animate loop loopDelay={600} />
                    </motion.a>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* phone menu: lines -> cross */}
            <button className="mn-menu" type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile((m) => !m)}>
              <Menu size={22} animate={mobile} />
            </button>
          </div>

          {/* desktop preview panel */}
          <AnimatePresence initial={false}>
            {open !== null && !mobile && (
              <motion.div
                key="panel"
                className="mn-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onMouseEnter={() => closeT.current && clearTimeout(closeT.current)}
              >
                <AnimatePresence initial={false} mode="popLayout" custom={dir}>
                  <motion.div
                    key={open}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ x: 40 * d, opacity: 0, filter: "blur(6px)" }),
                      center: { x: 0, opacity: 1, filter: "blur(0px)" },
                      exit: (d: number) => ({ x: -40 * d, opacity: 0, filter: "blur(6px)" }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    {items[open].panel}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* phone menu panel */}
          <AnimatePresence initial={false}>
            {mobile && (
              <motion.div key="m" className="mn-panel mn-mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                <nav aria-label="Mobile">
                  {[{ href: "/", label: "Home" }, ...items, { href: "/admin", label: "Admin" }].map((it, i) => (
                    <motion.div key={it.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { ...spring, delay: 0.04 * i } }}>
                      <AnimateIcon animateOnHover asChild><Link href={it.href} className={`mn-m-link${pathname === it.href ? " on" : ""}`}>
                        {it.label}
                        <Arrow />
                      </Link></AnimateIcon>
                    </motion.div>
                  ))}
                </nav>
                <div className="mn-m-ctas">
                  <AnimateIcon animateOnHover asChild><Link href="/book" className="mn-go">Book a service <Arrow /></Link></AnimateIcon>
                  <a href={site.phoneHref} className="mn-ghost">Call {site.phone}</a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
