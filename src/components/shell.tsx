'use client';
import Link from 'next/link';
import Image from '@/components/site-image';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X, Instagram, Linkedin } from 'lucide-react';
import { assets, navigation, site } from '@/data/site';

function currentSection(path: string, href: string) {
  if (path === href) return 'page';
  if (href !== '/' && path.startsWith(href + '/')) return 'location';
}

function DesktopNavigation({ path }: { path: string }) {
  const desktopNav = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useLayoutEffect(() => {
    const nav = desktopNav.current;
    const target = nav?.querySelector<HTMLAnchorElement>('[data-preview]');
    const marker = cursor.current;
    if (!nav || !target || !marker) return;

    const align = () => {
      marker.style.transform = `translateX(${target.offsetLeft}px)`;
      marker.style.width = `${target.offsetWidth}px`;
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(nav);
    observer.observe(target);
    return () => observer.disconnect();
  }, [preview]);

  return (
    <nav
      ref={desktopNav}
      className="desktop-nav"
      aria-label="Main navigation"
      data-tracking={preview !== null || undefined}
      onPointerLeave={event => {
        const focused = event.currentTarget.querySelector<HTMLElement>('a:focus-visible');
        setPreview(focused?.dataset.route ?? null);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null);
      }}
    >
      {navigation.map(([name, href]) => (
        <Link
          key={href}
          href={href}
          aria-current={currentSection(path, href)}
          data-route={href}
          data-preview={preview === href || undefined}
          onPointerEnter={event => { if (event.pointerType !== 'touch') setPreview(href); }}
          onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setPreview(href); }}
        >
          <span>{name}</span>
        </Link>
      ))}
      {preview !== null && <span ref={cursor} className="nav-cursor" aria-hidden="true" />}
    </nav>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [pressedRoute, setPressedRoute] = useState<string | null>(null);
  const path = usePathname().replace(/\/$/, '') || '/';
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = panel.current?.querySelector<HTMLAnchorElement>('a');
    first?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (e.key !== 'Tab') return;
      const links = panel.current?.querySelectorAll<HTMLElement>('button, a');
      if (!links?.length) return;
      const all: HTMLElement[] = Array.from(links);
      const index = all.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && index === 0) { e.preventDefault(); all[all.length - 1].focus(); }
      else if (!e.shiftKey && index === all.length - 1) { e.preventDefault(); all[0].focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = before; document.removeEventListener('keydown', onKey); };
  }, [open]);
  useEffect(() => { const close = () => { if (window.innerWidth > 1180) setOpen(false); }; window.addEventListener('resize', close); return () => window.removeEventListener('resize', close); }, []);
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Team Maverick home" onClick={() => setOpen(false)}><span className="brand-mark"><Image src={assets.logo} alt="" width={300} height={154} preload /></span></Link>
    <DesktopNavigation path={path} />
    <button ref={toggle} className="menu-toggle" tabIndex={open ? -1 : undefined} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Open menu" onClick={() => setOpen(!open)}><Menu /></button>
    {open && (
      <div ref={panel} id="mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
        <div className="mobile-menu-top">
          <span className="eyebrow">EXPLORE MAVERICK</span>
          <button aria-label="Close navigation" onClick={() => { setOpen(false); toggle.current?.focus(); }}><X size={21} /></button>
        </div>
        <nav aria-label="Mobile navigation" onPointerUp={() => setPressedRoute(null)} onPointerCancel={() => setPressedRoute(null)}>
          {navigation.map(([name, href], i) => (
            <Link
              key={href}
              href={href}
              aria-current={currentSection(path, href)}
              data-pressed={pressedRoute === href || undefined}
              onPointerDown={event => { if (event.pointerType === 'touch') setPressedRoute(href); }}
              onClick={() => setOpen(false)}
            >
              <span aria-hidden="true">0{i + 1}</span>{name}<ArrowUpRight size={22} />
            </Link>
          ))}
        </nav>
        <p>STUDENT ENGINEERS. SHARED AMBITION.</p>
      </div>
    )}
  </header>;
}
const workshopMap = 'https://www.google.com/maps/place/Team+Maverick/@18.4896617,73.8530225,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2c10070f549d9:0xdceb5286bb93abd2!8m2!3d18.4896617!4d73.8530225!16s%2Fg%2F11ytdnxh3d?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-top">
      <div>
        <Link href="/" className="footer-wordmark">
          <Image src={assets.logo} alt="" width={48} height={25} />
          TEAM MAVERICK
        </Link>
        <address className="workshop-address">
          <strong>Motorsports Workshop</strong>
          <span>Pune Vidhyarthi Grihas College of Engineering and Technology</span>
          <span>44, Shiv Darshan Rd, Parvati<br />
            Nirmal Baug Colony, Vidya Nagari, Parvati Paytha<br />
            Pune, Maharashtra&nbsp;411009
          </span>
          <a className="workshop-map" href={workshopMap} target="_blank" rel="noopener noreferrer">
            <Image src="/images/google-maps.png" width={18} height={18} alt="" />
            View on Google Maps
          </a>
        </address>
      </div>
      <div className="footer-links">
        {navigation.slice(1).map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
        <Link href="/team">Team & Alumni</Link>
      </div>
      <div className="footer-contact">
        <h2>Get in touch</h2>
        <dl>
          <div><dt>Email</dt><dd>team.maverick@example.com</dd></div>
          <div><dt>Phone</dt><dd>+91 XXXXX XXXXX</dd></div>
        </dl>
        <div className="social-links">
          <a href={site.instagram} aria-label="Team Maverick on Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={19} /></a>
          <a href={site.linkedin} aria-label="Team Maverick on LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={19} /></a>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Team Maverick. All rights reserved.</p>
      <a href="#main">Back to top</a>
    </div>
  </footer>;
}
