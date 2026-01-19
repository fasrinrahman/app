import React, { useEffect, useMemo, useState } from "react";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";

import { BUSINESS } from "@/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";

const encode = (s) => encodeURIComponent(s);

const storageKey = "smartprint_contact_submissions_v1";

function safeParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

export default function Contact() {
  const callHref = `tel:${BUSINESS.phoneDisplay.replace(/\s+/g, "")}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encode(
    BUSINESS.locationCode,
  )}`;

  const whatsappHref = useMemo(() => {
    const number = BUSINESS.phoneE164.replace("+", "");
    return `https://wa.me/${number}?text=${encode(BUSINESS.whatsappDefaultMessage)}`;
  }, []);

  const mapEmbedSrc = useMemo(
    () =>
      `https://www.google.com/maps?q=${encode(
        BUSINESS.locationCode,
      )}&output=embed`,
    [],
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const stored = safeParse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) setRecent(stored);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.error("Please fill Name, Phone, and Message.");
      return;
    }

    const entry = {
      id: `${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const next = [entry, ...recent].slice(0, 5);
    setRecent(next);
    localStorage.setItem(storageKey, JSON.stringify(next));

    setMessage("");

    toast.success("Message saved. We’ll contact you shortly.", {
      description:
        "This website form is frontend-only for now (MOCK). You can also call or WhatsApp for the fastest response.",
    });
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Call, message, or visit Smart Print in Beruwala. For the fastest
            service, send your file and details on WhatsApp.
          </p>

          <div className="mt-6 grid gap-3">
            <Button
              asChild
              size="lg"
              className="justify-start bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
            >
              <a href={callHref}>
                <Phone className="mr-2 h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="justify-start border-slate-200 bg-white/75 backdrop-blur-xl hover:bg-white"
            >
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-4 w-4 text-[color:var(--brand-amber)]" />
                Chat on WhatsApp
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="justify-start border-slate-200 bg-white/75 backdrop-blur-xl hover:bg-white"
            >
              <a href={directionsHref} target="_blank" rel="noreferrer">
                <MapPin className="mr-2 h-4 w-4 text-[color:var(--brand-blue)]" />
                Get Directions
              </a>
            </Button>
          </div>

          <Card className="mt-6 border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-base text-slate-900">Address</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              <div>{BUSINESS.addressLines[0]}</div>
              <div>{BUSINESS.addressLines[1]}</div>
              <div className="mt-2 text-xs text-slate-500">
                Location code: {BUSINESS.locationCode}
              </div>
            </CardContent>
          </Card>

          {recent.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white/60 p-5 backdrop-blur-xl">
              <div className="text-sm font-semibold text-slate-900">
                Recent messages (saved on this device)
              </div>
              <div className="mt-4 space-y-3">
                {recent.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-white/50 bg-white/70 p-4"
                  >
                    <div className="text-xs font-semibold text-slate-900">
                      {r.name} · {r.phone}
                    </div>
                    <div className="mt-1 text-sm text-slate-600">{r.message}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <Card className="border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">
                Send a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Name
                    </label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 h-11"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Phone
                    </label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07X XXX XXXX"
                      className="mt-1 h-11"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Message
                  </label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need: service, size, colour/black, quantity, deadline…"
                    className="mt-1 min-h-[120px]"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[color:var(--brand-blue)] text-white hover:bg-[color:var(--brand-blue-600)]"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Submit
                </Button>
                <p className="text-xs text-slate-500">
                  Form submissions are stored locally (MOCK) for now. For urgent
                  jobs, please call or WhatsApp.
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
            <iframe
              title="Smart Print Map"
              src={mapEmbedSrc}
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
