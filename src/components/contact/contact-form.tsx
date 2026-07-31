"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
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

const SUBJECTS = [
  "General enquiry",
  "Private events & parties",
  "Press & media",
  "Feedback",
  "Careers",
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) return;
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
          <h3 className="font-display text-3xl">Message sent</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-md">
            Thanks, {form.name.split(" ")[0]}. This is a demo build, so no
            message was actually delivered — in production this form would
            route straight to our team.
          </p>
        </div>
        <Button
          variant="outline"
          className="rounded-none border-white/20"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
        >
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-name">Full name</Label>
          <Input
            id="c-name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className="rounded-none h-12 bg-transparent border-white/20"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-email">Email</Label>
          <Input
            id="c-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            className="rounded-none h-12 bg-transparent border-white/20"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="c-subject">Subject</Label>
        <Select value={form.subject} onValueChange={(v) => update("subject", v)}>
          <SelectTrigger
            id="c-subject"
            className="rounded-none h-12 w-full bg-transparent border-white/20"
          >
            <SelectValue placeholder="What's this about?" />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="c-message">Message</Label>
        <Textarea
          id="c-message"
          required
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell us a little more..."
          className="rounded-none min-h-36 bg-transparent border-white/20"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="rounded-none h-13 mt-2 text-sm tracking-wide uppercase"
      >
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
