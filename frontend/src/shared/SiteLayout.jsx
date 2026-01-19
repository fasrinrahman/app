import React, { useMemo, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  ChevronRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Printer,
  X,
} from "lucide-react";

import { BUSINESS } from "@/mock";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

import logoPrimary from "@/assets/smartprint-logo-primary.png";

const encode = (s) => encodeURIComponent(s);

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
          isActive
            ? "bg-slate-900/5 text-slate-900"
            : "text-slate-700 hover:bg-slate-900/5 hover:text-slate-900",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

function TopBar() {
  const callHref = `tel:${BUSINESS.phoneDisplay.replace(/\s+/g, "")}`;
  const directionsHref = useMemo(
    () =>
      `https://www.google.com/maps/dir/?api=1&destination=${encode(
        BUSINESS.locationCode,
      )}`,
    [],
  );

  return (
    <div className="border-b border-slate-200/70 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-[color:var(--brand-amber)]" />
          <span className="hidden sm:inline">{BUSINESS.locationCode}</span>
          <span className="sm:hidden">Beruwala</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white sm:inline-flex"
            href={directionsHref}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions <ChevronRight className="h-3.5 w-3.5" />
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-3 py-1 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--brand-blue-600)]"
            href={callHref}
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  const callHref = `tel:${BUSINESS.phoneDisplay.replace(/\s+/g, "")}`;

  const nav = (
    <>
      <NavItem to="/" onClick={() => setOpen(false)}>
        Home
      </NavItem>
      <NavItem to="/services" onClick={() => setOpen(false)}>
        Services
      </NavItem>
      <NavItem to="/about" onClick={() => setOpen(false)}>
        About Us
      </NavItem>
      <NavItem to="/contact" onClick={() => setOpen(false)}>
        Contact Us
      </NavItem>
    </>
  );

  return (
    <div className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoPrimary}
            alt="Smart Print logo"
            className="h-10 w-auto"
            loading="eager"
          />
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-slate-900">
              {BUSINESS.name}
            </div>
            <div className="text-xs text-slate-500">{BUSINESS.tagline}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">{nav}</nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            size="sm"
            className="bg-[color:var(--brand-amber)] text-slate-900 hover:bg-[color:var(--brand-amber-600)]"
          >
            <a href={callHref}>
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="border-slate-200 bg-white/70">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[320px] bg-white/80 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Printer className="h-5 w-5 text-[color:var(--brand-blue)]" />
                  <div className="text-sm font-semibold text-slate-900">
                    {BUSINESS.name}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  className="h-9 w-9 p-0"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <Separator className="my-4" />

              <div className="grid gap-1">{nav}</div>

              <Separator className="my-4" />

              <Button
                asChild
                className="w-full bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
              >
                <a href={callHref}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* thin brand stripe */}
      <div className="h-[3px] w-full bg-[linear-gradient(90deg,rgba(11,61,141,1)_0%,rgba(0,167,86,1)_35%,rgba(226,0,20,1)_60%,rgba(247,164,15,1)_100%)]" />
    </div>
  );
}

function Footer() {
  const callHref = `tel:${BUSINESS.phoneDisplay.replace(/\s+/g, "")}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encode(
    BUSINESS.locationCode,
  )}`;
  const number = BUSINESS.phoneE164.replace("+", "");
  const whatsappHref = `https://wa.me/${number}?text=${encode(
    BUSINESS.whatsappDefaultMessage,
  )}`;

  return (
    <footer className="border-t border-slate-200/70 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src={logoPrimary}
              alt="Smart Print"
              className="h-10 w-auto"
              loading="lazy"
            />
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {BUSINESS.name}
              </div>
              <div className="text-xs text-slate-500">{BUSINESS.tagline}</div>
            </div>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            Best Printing & Graphic Design Shop in Beruwala — fast, affordable, and
            reliable service for students, offices, and small businesses.
          </p>
        </div>

        <div className="lg:col-span-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Quick links
          </div>
          <div className="mt-3 grid gap-2 text-sm">
            <Link className="text-slate-700 hover:text-slate-900" to="/services">
              Services
            </Link>
            <Link className="text-slate-700 hover:text-slate-900" to="/about">
              About Us
            </Link>
            <Link className="text-slate-700 hover:text-slate-900" to="/contact">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Contact
          </div>
          <div className="mt-3 grid gap-2 text-sm text-slate-700">
            <div>
              {BUSINESS.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
              <div className="mt-1 text-xs text-slate-500">
                Location code: {BUSINESS.locationCode}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button
                asChild
                size="sm"
                className="bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
              >
                <a href={callHref}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-slate-200 bg-white/75 hover:bg-white"
              >
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4 text-[color:var(--brand-amber)]" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-slate-200 bg-white/75 hover:bg-white"
              >
                <a href={directionsHref} target="_blank" rel="noreferrer">
                  <MapPin className="mr-2 h-4 w-4 text-[color:var(--brand-blue)]" />
                  Directions
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--brand-amber)]" />
            <span>Beruwala, Sri Lanka</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloatingButton() {
  const number = BUSINESS.phoneE164.replace("+", "");
  const href = `https://wa.me/${number}?text=${encode(
    BUSINESS.whatsappDefaultMessage,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-[84px] right-5 z-50 flex items-center gap-3 rounded-full border border-white/30 bg-slate-900/70 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-slate-900 sm:bottom-5"
      aria-label="Chat on WhatsApp"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--brand-amber)] text-slate-900 transition-colors group-hover:bg-[color:var(--brand-amber-600)]">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(11,61,141,0.10),transparent_55%),radial-gradient(circle_at_bottom,rgba(247,164,15,0.10),transparent_55%)]">
      <TopBar />
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
