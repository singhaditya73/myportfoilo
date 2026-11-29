"use client";

import {
  CheckCircleIcon,
  CopyIcon,
  Loader2Icon,
  MailIcon,
  SendIcon,
  SparklesIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { USER } from "@/data/user";
import { decodeEmail } from "@/utils/string";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const directEmail = decodeEmail(USER.email);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const copyEmail = async () => {
    await navigator.clipboard.writeText(directEmail);
    toast.success("Email copied to clipboard");
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

      if (!accessKey) {
        const subject = encodeURIComponent(
          `Portfolio Inquiry from ${data.name}`
        );
        const body = encodeURIComponent(
          `From: ${data.name} (${data.email})\n\n${data.message}`
        );
        window.location.href = `mailto:${directEmail}?subject=${subject}&body=${body}`;
        toast.success("Opening your email app with the message pre-filled");
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          reset();
          onClose();
        }, 2000);
        return;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          message: data.message,
          subject: `New Portfolio Message from ${data.name}`,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message");
      }

      setIsSuccess(true);
      toast.success("Message sent!");
      setTimeout(() => {
        setIsSuccess(false);
        reset();
        onClose();
      }, 2400);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to send message"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="fixed top-1/2 left-1/2 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-0 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Classical Halftone Artwork Background + Dark Tone Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/backgrounds/HYSfFC8bMAAQokc.jpeg"
            alt=""
            className="h-full w-full object-cover object-left opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/78 via-zinc-950/86 to-zinc-950/94" />
        </div>

        {/* Top luminous hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-px w-full bg-gradient-to-r from-transparent via-amber-300/70 to-transparent"
        />

        <div className="relative z-10 p-5 sm:p-6">
          <DialogHeader className="space-y-2 text-left">
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] tracking-widest text-amber-300 uppercase">
              <SparklesIcon className="size-3" />
              <span>Direct Contact</span>
            </div>

            <DialogTitle className="font-heading text-2xl font-bold tracking-tight text-white">
              Let&apos;s Connect
            </DialogTitle>
            <DialogDescription className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Send a message directly or reach out via email.
            </DialogDescription>

            {/* Quick email pill */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`mailto:${directEmail}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <MailIcon className="size-3.5 text-amber-300" />
                <span className="truncate">{directEmail}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email address"
                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <CopyIcon className="size-3" />
                <span>Copy</span>
              </button>
            </div>
          </DialogHeader>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center space-y-3 py-10 text-center"
            >
              <div className="flex size-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                <CheckCircleIcon className="size-7" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-semibold text-white">
                  Message Ready!
                </h3>
                <p className="text-xs text-zinc-400 sm:text-sm">
                  Thanks for reaching out — I&apos;ll reply soon.
                </p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs text-zinc-400"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    placeholder="Alex Rivera"
                    className="border-white/12 bg-zinc-900/80 text-white placeholder:text-zinc-500 focus-visible:border-amber-300/60 focus-visible:ring-0"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs text-zinc-400"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="alex@company.com"
                    className="border-white/12 bg-zinc-900/80 text-white placeholder:text-zinc-500 focus-visible:border-amber-300/60 focus-visible:ring-0"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email format",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-zinc-400"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Hey Aditya, let's build something together..."
                  className="min-h-[110px] resize-none border-white/12 bg-zinc-900/80 text-white placeholder:text-zinc-500 focus-visible:border-amber-300/60 focus-visible:ring-0"
                  {...register("message", { required: "Message is required" })}
                />
                {errors.message && (
                  <p className="text-xs text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg transition-all hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2Icon className="size-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <SendIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
