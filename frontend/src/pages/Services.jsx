import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  BookOpen,
  Coffee,
  Copy,
  FileText,
  Frame,
  Globe2,
  Languages,
  Palette,
  PenTool,
  Printer,
  Search,
  Shield,
  Sparkles,
  Tag,
  Timer,
  Wallet,
} from "lucide-react";

import { BUSINESS, SERVICES, WHY_US } from "@/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const ICONS = {
  Copy,
  Palette,
  Tag,
  Sticker: BadgeCheck,
  Printer,
  Languages,
  PenTool,
  Sparkles,
  BookOpen,
  FileText,
  Frame,
  Coffee,
  Shield,
};

const encode = (s) => encodeURIComponent(s);

const categories = ["All", "Printing", "Design", "Typing", "Finishing", "Custom"];

function ServiceCard({ s }) {
  const Icon = ICONS[s.icon] || Printer;

  return (
    <Card className="group h-full border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--brand-amber-soft)]">
              <Icon className="h-5 w-5 text-[color:var(--brand-blue)]" />
            </div>
            <div>
              <CardTitle className="text-base text-slate-900">{s.name}</CardTitle>
              <div className="mt-1 text-xs text-slate-500">{s.category}</div>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="bg-slate-100 text-slate-700"
          >
            Fast
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex h-full flex-col">
        <p className="text-sm leading-relaxed text-slate-600">{s.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <Button
            asChild
            variant="ghost"
            className="px-0 text-[color:var(--brand-blue)] hover:bg-transparent hover:text-[color:var(--brand-blue-600)]"
          >
            <Link to="/contact">Request quote</Link>
          </Button>
          <div className="text-xs text-slate-500">Walk-in welcome</div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Services() {
  const [query, setQuery] = useState("");

  const byCategory = useMemo(() => {
    const grouped = new Map();
    SERVICES.forEach((s) => {
      const key = s.category;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(s);
    });
    return grouped;
  }, []);

  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encode(
    BUSINESS.locationCode,
  )}`;

  const filterServices = (list, category) => {
    const q = query.trim().toLowerCase();
    return list
      .filter((s) => (category === "All" ? true : s.category === category))
      .filter((s) =>
        q
          ? `${s.name} ${s.description} ${s.category}`.toLowerCase().includes(q)
          : true,
      );
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Services
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Complete printing, design, typing, and finishing services in Beruwala.
            Send your file via WhatsApp or visit us — we’ll handle the rest.
          </p>
        </div>

        <div className="w-full max-w-md">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services… (e.g., sticker, CV, binding)"
              className="h-11 pl-9"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {WHY_US.map((w) => {
              const I =
                {
                  BadgeCheck,
                  Timer,
                  Wallet,
                  Globe2,
                }[w.icon] || BadgeCheck;
              return (
                <span
                  key={w.title}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-700 backdrop-blur-xl"
                >
                  <I className="h-3.5 w-3.5 text-[color:var(--brand-blue)]" />
                  {w.title}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200/70 bg-white/60 p-5 shadow-sm backdrop-blur-xl sm:p-6">
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
            {categories.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-xl data-[state=active]:border-[color:var(--brand-blue)] data-[state=active]:bg-white data-[state=active]:text-slate-900"
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((c) => {
            const list = filterServices(SERVICES, c);
            return (
              <TabsContent key={c} value={c} className="mt-6">
                {list.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-8 text-center text-sm text-slate-600">
                    No services matched your search.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((s) => (
                      <ServiceCard key={s.id} s={s} />
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-base text-slate-900">
              Need quick pricing?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-slate-600">
              For the fastest quote, tell us: service type, paper size, colour or
              black, quantity, and when you need it.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
              >
                <Link to="/contact">Request a quote</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-slate-200 bg-white/75 hover:bg-white"
              >
                <a href={directionsHref} target="_blank" rel="noreferrer">
                  Get Directions
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(11,61,141,0.16),rgba(11,61,141,0)_60%)]" />
          <CardHeader>
            <CardTitle className="text-base text-slate-900">
              Service categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
              {[...byCategory.keys()].map((k) => (
                <div
                  key={k}
                  className="flex items-center justify-between rounded-xl border border-white/50 bg-white/60 px-3 py-2"
                >
                  <span className="font-medium">{k}</span>
                  <span className="text-xs text-slate-500">
                    {byCategory.get(k).length}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
