"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const TIME_SLOTS = (() => {
  const slots: string[] = [];
  let hour = 12;
  let minute = 0;
  let isPM = true;
  for (let i = 0; i < 26; i++) {
    const displayHour = hour === 0 ? 12 : hour;
    const label = `${displayHour}:${minute === 0 ? "00" : "30"} ${isPM ? "PM" : "AM"}`;
    slots.push(label);
    minute += 30;
    if (minute === 60) {
      minute = 0;
      hour += 1;
      if (hour === 12) isPM = !isPM;
      if (hour > 12) hour = 1;
    }
  }
  return slots;
})();

const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8+"];

type FormState = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  occasion: "",
  notes: "",
};

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time || !form.guests) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-start gap-5 border border-white/10 bg-card/40 p-8 sm:p-10"
      >
        <CheckCircle2 className="size-10 text-gold" strokeWidth={1.3} />
        <div>
          <h3 className="font-display text-3xl">Request received</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-md">
            Thank you, {form.name.split(" ")[0]}. We&apos;ve noted your
            request for {form.guests} {form.guests === "1" ? "guest" : "guests"}{" "}
            on {form.date} at {form.time}. As this is a demo site, no booking
            has actually been made — for a real reservation, please call us
            directly and we&apos;ll confirm right away.
          </p>
        </div>
        <a
          href={siteConfig.phone.href}
          className="flex items-center gap-2 text-gold hover:text-gold-soft transition-colors font-medium"
        >
          <Phone className="size-4" />
          {siteConfig.phone.display}
        </a>
        <Button
          variant="outline"
          className="rounded-none border-white/20 mt-2"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
        >
          Make another request
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Ananya Rao"
            className="rounded-none h-12 bg-transparent border-white/20"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="98765 43210"
            className="rounded-none h-12 bg-transparent border-white/20"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email (optional)</Label>
        <Input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="you@example.com"
          className="rounded-none h-12 bg-transparent border-white/20"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            required
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            className="rounded-none h-12 bg-transparent border-white/20"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="time">Time</Label>
          <Select value={form.time} onValueChange={(v) => update("time", v)}>
            <SelectTrigger
              id="time"
              className="rounded-none h-12 w-full bg-transparent border-white/20"
            >
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="guests">Guests</Label>
          <Select value={form.guests} onValueChange={(v) => update("guests", v)}>
            <SelectTrigger
              id="guests"
              className="rounded-none h-12 w-full bg-transparent border-white/20"
            >
              <SelectValue placeholder="Party size" />
            </SelectTrigger>
            <SelectContent>
              {GUEST_OPTIONS.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="occasion">Occasion (optional)</Label>
        <Input
          id="occasion"
          value={form.occasion}
          onChange={(e) => update("occasion", e.target.value)}
          placeholder="Birthday, anniversary, business dinner..."
          className="rounded-none h-12 bg-transparent border-white/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Special requests (optional)</Label>
        <Textarea
          id="notes"
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Window table, dietary notes, seating preference..."
          className="rounded-none min-h-28 bg-transparent border-white/20"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="rounded-none h-13 mt-2 text-sm tracking-wide uppercase"
      >
        {submitting ? "Sending request..." : "Request Reservation"}
      </Button>
    </form>
  );
}
