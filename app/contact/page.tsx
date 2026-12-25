
const DISCORD_SUPPORT_URL = "https://discord.gg/3qbKqxBJDa";

export default function ContactPage() {
  return (
    <main className="min-h-screen px-6 py-16 text-[#f4f8ff] sm:py-20">
      <div className="mx-auto max-w-5xl">
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm text-[#9eb6ca] transition-colors duration-500 hover:text-[#73d9eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] focus-visible:ring-offset-4 focus-visible:ring-offset-[#061525]"
        >
          <span aria-hidden="true">←</span>
          Back to Quill & Ink
        </a>

        <header className="mt-16 max-w-3xl">
          <h1 className="text-4xl font-semibold leading-tight text-[#f7fbff] sm:text-6xl">
            Get in touch
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#aebfce] sm:text-lg">
            Have a question about Quill & Ink, Premium, payments, or the
            service? We're happy to hear from you.
          </p>
        </header>

        <section
          aria-label="Contact options"
          className="mt-16 grid gap-12 border-y border-[#6d89a3]/20 py-10 sm:grid-cols-[1.2fr_0.8fr] sm:gap-16 sm:py-12"
        >
          <article>
            <h2 className="text-2xl font-medium text-[#f1f7ff] sm:text-3xl">
              Quill & Ink Support
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#aebfce]">
              For general questions, Premium enquiries, payment questions, or
              other service-related matters.
            </p>

            <a
              href="mailto:quillandinkofficial@gmail.com"
              className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#73d9eb] px-6 py-3 font-medium text-[#061525] shadow-[0_4px_20px_rgba(115,217,235,0.08)] transition-all duration-500 ease-in-out hover:-translate-y-1 hover:bg-[#b8f0fa] hover:shadow-[0_8px_28px_rgba(115,217,235,0.18)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb] focus-visible:ring-offset-4 focus-visible:ring-offset-[#061525]"
            >
              Email us
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>

            <div className="mt-8">
              <p className="text-sm text-[#71889b]">
                Prefer Discord?
              </p>

              <a
                href={DISCORD_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg py-2 text-[#73d9eb] transition-colors duration-500 hover:text-[#dff7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
              >
                Join our Support Server
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            </div>
          </article>

          <article className="flex flex-col border-t border-[#d0b16b]/25 pt-8 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
            <h2 className="text-2xl font-medium text-[#f1f7ff] sm:text-3xl">
              Premium & Payments
            </h2>

            <p className="mt-4 leading-7 text-[#aebfce]">
              If you have a question about Premium access, a payment, or a
              transaction, contact us using the email address provided here.
            </p>

            <a
              href="mailto:quillandinkofficial@gmail.com"
              className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-lg py-2 text-[#d0b16b] transition-colors duration-500 hover:text-[#f0dcae] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b]"
            >
              Contact support
              <span aria-hidden="true">↗</span>
            </a>

            <div className="mt-auto pt-8">
              <a
                href="/pricing"
                className="group inline-flex min-h-12 w-full items-center justify-between rounded-lg border border-[#d0b16b]/35 px-5 py-3 text-[#d0b16b] transition-all duration-500 ease-in-out hover:-translate-y-0.5 hover:border-[#d0b16b]/70 hover:bg-[#d0b16b]/[0.07] hover:shadow-[0_8px_24px_rgba(208,177,107,0.07)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0b16b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#061525]"
              >
                View Pricing
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </article>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold text-[#f1f7ff]">
            Before contacting us
          </h2>

          <p className="mt-4 leading-7 text-[#aebfce]">
            For questions about purchases, refunds, privacy, or use of the
            service, you may also find the answer in our policies.
          </p>

          <nav
            aria-label="Policies"
            className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2"
          >
            <a
              href="/terms"
              className="group inline-flex min-h-11 items-center justify-between rounded-lg px-3 text-[#73d9eb] transition-colors duration-500 hover:bg-[#73d9eb]/[0.05] hover:text-[#dff7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
            >
              Terms & Conditions
              <span
                aria-hidden="true"
                className="text-[#71889b] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[#73d9eb]"
              >
                →
              </span>
            </a>

            <a
              href="/privacy"
              className="group inline-flex min-h-11 items-center justify-between rounded-lg px-3 text-[#73d9eb] transition-colors duration-500 hover:bg-[#73d9eb]/[0.05] hover:text-[#dff7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
            >
              Privacy Policy
              <span
                aria-hidden="true"
                className="text-[#71889b] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[#73d9eb]"
              >
                →
              </span>
            </a>

            <a
              href="/refunds"
              className="group inline-flex min-h-11 items-center justify-between rounded-lg px-3 text-[#73d9eb] transition-colors duration-500 hover:bg-[#73d9eb]/[0.05] hover:text-[#dff7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
            >
              Cancellation & Refunds
              <span
                aria-hidden="true"
                className="text-[#71889b] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[#73d9eb]"
              >
                →
              </span>
            </a>

            <a
              href="/shipping"
              className="group inline-flex min-h-11 items-center justify-between rounded-lg px-3 text-[#73d9eb] transition-colors duration-500 hover:bg-[#73d9eb]/[0.05] hover:text-[#dff7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73d9eb]"
            >
              Shipping Policy
              <span
                aria-hidden="true"
                className="text-[#71889b] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[#73d9eb]"
              >
                →
              </span>
            </a>
          </nav>
        </section>

        <footer className="mt-20 border-t border-[#6d89a3]/15 pt-8 text-sm leading-7 text-[#71889b]">
          <p>
            Quill & Ink is a digital service. For support or business
            enquiries, contact us at{" "}
            <a
              href="mailto:quillandinkofficial@gmail.com"
              className="text-[#73d9eb] transition-colors duration-500 hover:text-[#dff7ff] focus-visible:outline-none focus-visible:underline"
            >
              quillandinkofficial@gmail.com
            </a>
            .
          </p>

          <p className="mt-3">
            You may also join our{" "}
            <a
              href={DISCORD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#73d9eb] transition-colors duration-500 hover:text-[#dff7ff] focus-visible:outline-none focus-visible:underline"
            >
              Support Server
            </a>{" "}
            on Discord for assistance.
          </p>
        </footer>
      </div>
    </main>
  );
}
