
import { ArrowUpRight, GitBranch, Mail, Send } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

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
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28"
    >
      <Container size="xl">
        <SectionHeading
          eyebrow="Establish Connection"
          title="Let's Build Something Meaningful."
          description="Have a project, opportunity, or technical challenge in mind? I'd be glad to hear from you."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Contact information */}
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

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={
                        link.href.startsWith("https://")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        link.href.startsWith("https://")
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

          {/* Contact form UI */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="mb-7">
              <p className="text-sm font-semibold text-foreground">
                Send a message
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in the details below. Form submission and
                validation will be connected in the next steps.
              </p>
            </div>

            <form className="space-y-5">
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
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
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
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
              </div>

              <button
                type="button"
                disabled
                className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-[#0B1118] opacity-70 sm:w-auto"
              >
                <Send size={16} aria-hidden="true" />
                Email integration coming next
              </button>

              <p className="text-xs leading-5 text-muted-foreground">
                This form is currently a UI preview. It does not send
                or store messages yet.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
