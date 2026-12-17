
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  Download,
  GitBranch,
  Mail,
  Send
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { Reveal } from '../../components/ui/reveal';

type FormStatus = {
  type: "success" | "error";
  message: string;
};

const contactLinks = [
  {
    label: "Professional Email",
    value: "ashaduzzaman099@gmail.com",
    href: "mailto:ashaduzzaman099@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub Repository",
    value: "EventHive — Backend API",
    href: "https://github.com/Ashaduzzaman099/eventhive",
    icon: GitBranch,
  },
];

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message. Please try again.",
        );
      }

      setStatus({
        type: "success",
        message:
          result.message ||
          "Your message was accepted by the email provider.",
      });

      reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again later.",
      });
    }
  }

  return (
    <Reveal>
      <section
        id="contact"
        aria-label="Contact"
        className="relative py-24 sm:py-28"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="Establish Connection"
            title="Let's Build Something Meaningful."
            description="Have a project, opportunity, or technical challenge in mind? I'd be glad to hear from you."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Contact Information */}
            <div>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <p className="text-sm font-semibold text-foreground">
                  Get in touch
                </p>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {"I'm"} interested in software development opportunities,
                  backend engineering, business automation, and practical
                  technology solutions.
                </p>

                <div className="mt-8 space-y-5">
                  {contactLinks.map((link) => {
                    const Icon = link.icon;
                    const isExternal = link.href.startsWith("https://");

                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={
                          isExternal
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group flex items-center gap-4 rounded-xl border border-border/70 p-4 transition-colors hover:border-primary/50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon size={19} aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-xs text-muted-foreground">
                            {link.label}
                          </span>

                          <span className="mt-1 block break-words text-sm font-medium text-foreground">
                            {link.value}
                          </span>
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
              <a
                href="/assets/resume.pdf"
                download="Md-Ashaduzzaman-Ashik-Resume.pdf"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/40 px-5 py-3.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
              <div className="mt-6 rounded-2xl border border-border/70 p-6">
                <p className="text-sm font-medium text-foreground">
                  Open to meaningful opportunities
                </p>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {"Let's"} connect and discuss how thoughtful engineering
                  can solve real-world problems.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="mb-7">
                <p className="text-sm font-semibold text-foreground">
                  Send a message
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  Share a few details and {"I'll"} be glad to connect.
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot spam protection */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">
                    Leave this field empty
                  </label>

                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                {/* Name and Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={
                        errors.name
                          ? "contact-name-error"
                          : undefined
                      }
                      {...register("name")}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                    />

                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 text-xs text-red-400"
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Email
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                      {...register("email")}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                    />

                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 text-xs text-red-400"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    aria-invalid={!!errors.subject}
                    aria-describedby={
                      errors.subject
                        ? "contact-subject-error"
                        : undefined
                    }
                    {...register("subject")}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />

                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    placeholder="Write your message here..."
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                    {...register("message")}
                    className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />

                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send size={16} aria-hidden="true" />

                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {/* Submission Status */}
                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={
                      status.type === "success"
                        ? "text-sm text-primary"
                        : "text-sm text-red-400"
                    }
                  >
                    {status.message}
                  </p>
                )}

                <p className="text-xs leading-5 text-muted-foreground">
                  Your message will be processed securely through
                  the portfolio contact service.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
