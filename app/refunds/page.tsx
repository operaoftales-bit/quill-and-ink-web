
export default function RefundsPage() {
  const sections = [
    {
      title: "1. Overview",
      paragraphs: [
        "This Cancellation & Refunds Policy explains how cancellations, refunds, and payment-related issues are handled for Quill & Ink Premium.",
        "Please read this policy before purchasing Premium. By completing a purchase, you acknowledge this policy, subject to any rights that apply to you under the law."
      ]
    },
    {
      title: "2. Premium Access",
      paragraphs: [
        "Quill & Ink Premium is currently sold as a fixed-duration digital service.",
        "₹350/~$4 for 30 days of Premium access.",
        "Premium access begins after the payment has been successfully verified and the purchase has been processed.",
        "Premium does not automatically renew. If you want additional Premium time after your current period ends, you must make another purchase through the Premium option in the bot's /setup command."
      ],
      highlight: true
    },
    {
      title: "3. Cancellation",
      paragraphs: [
        "Because Premium is currently purchased for a fixed 30-day period, there is no recurring subscription to cancel.",
        "After a purchase is completed, the access period normally remains active until it expires, unless access is otherwise suspended or terminated under our Terms & Conditions.",
        "Choosing not to use Premium does not cancel the purchased period or automatically qualify the purchase for a refund.",
        "If you no longer want Premium, you can simply choose not to purchase another period."
      ]
    },
    {
      title: "4. Refund Policy",
      paragraphs: [
        "Premium purchases are generally non-refundable once the access has been successfully provisioned.",
        "We generally do not provide refunds solely because a user changes their mind, chooses not to use Premium, or uses only part of the purchased 30-day period.",
        "This general policy also applies when a user leaves a Discord server, is removed from a server, loses access to their Discord account or server, or does not configure or use the available Premium features.",
        "A refund is not normally provided merely because a feature does not meet a user's personal expectations.",
        "If Premium access is terminated because of a violation of our Terms & Conditions, the purchase does not automatically qualify for a refund.",
        "These conditions do not override any refund or other remedy required by applicable law. We will review payment errors, confirmed duplicate charges, and other exceptional circumstances separately."
      ]
    },
    {
      title: "5. Failed or Unsuccessful Payments",
      paragraphs: [
        "A payment that is declined, fails, is cancelled, or is not successfully confirmed does not qualify for Premium activation.",
        "If money appears to have been deducted but Premium has not been activated, please allow time for the payment provider to update the transaction status. Some payment statuses take time to resolve.",
        "If the transaction remains unresolved, contact our support team with the transaction reference and a description of the issue. We can review the information available to us and help determine the appropriate next step.",
        "If the payment provider confirms that the transaction failed and the amount is eligible for reversal, the reversal will generally be handled through the provider's payment process."
      ]
    },
    {
      title: "6. Duplicate Payments",
      paragraphs: [
        "If you believe you were charged more than once for a single Premium purchase, please contact us so the transactions can be checked.",
        "Include the relevant transaction references, dates, and amounts. Do not send passwords, full card numbers, banking credentials, or other sensitive payment information.",
        "We will review the available payment records and, where a duplicate charge is confirmed, work towards an appropriate resolution in accordance with the payment provider's process and applicable law."
      ]
    },
    {
      title: "7. Service Interruptions and Technical Problems",
      paragraphs: [
        "We aim to keep Quill & Ink reliable and available, but interruptions may occur because of maintenance, Discord outages, hosting or database issues, network problems, or failures involving third-party services.",
        "A temporary interruption does not automatically qualify a purchase for a refund.",
        "If a significant or prolonged problem prevents you from receiving the Premium service you purchased, contact support with details of the issue. We may review the circumstances and consider an appropriate resolution, subject to applicable law.",
        "Please understand that not every technical issue can be resolved immediately, particularly when it depends on Discord or another external provider."
      ]
    },
    {
      title: "8. Abuse, Fraud, and Policy Violations",
      paragraphs: [
        "We may suspend or terminate Premium access when reasonably necessary to address suspected fraud, payment manipulation, unauthorised access attempts, exploitation of bugs, abuse, or other violations of our Terms & Conditions.",
        "A suspension or termination resulting from a policy violation does not automatically qualify the purchase for a refund.",
        "This section does not remove any rights or remedies that cannot legally be excluded."
      ]
    },
    {
      title: "9. Your Legal Rights",
      paragraphs: [
        "Nothing in this policy is intended to remove, restrict, or replace any consumer, cancellation, refund, or other legal right that cannot lawfully be excluded or waived.",
        "Where applicable law requires a refund, replacement, additional service period, or another remedy, that legal requirement takes precedence over any conflicting part of this policy."
      ]
    },
    {
      title: "10. How to Contact Support",
      paragraphs: [
        "If you experience a payment failure, a possible duplicate charge, missing Premium access, or another purchase-related problem, contact us through the official Quill & Ink Support Server.",
        "Please provide your Discord user ID if relevant, the approximate purchase date, the transaction reference, and a short explanation of the issue. Share only the information needed to investigate your request.",
        "We will review the details available to us and explain the next steps. Contacting support does not guarantee that a refund will be approved."
      ]
    },
    {
      title: "11. Changes to This Policy",
      paragraphs: [
        "We may update this policy when Quill & Ink, its Premium offering, payment processes, or applicable requirements change.",
        "The latest version will be published on this website with its updated date. We encourage you to review the policy before making a purchase.",
        "Changes to this policy do not remove rights that already apply to a transaction under applicable law."
      ]
    }
  ];

  return (
    <main className="min-h-screen px-5 py-12 text-[#f1f3f4] selection:bg-[#65d9ee]/25 selection:text-white sm:px-6 sm:py-16">
      <article className="mx-auto max-w-4xl">
        <a
          href="/"
          className="group inline-flex items-center gap-3 text-sm text-[#91a8b9] transition-colors duration-300 hover:text-[#eafaff]"
        >
          <span className="text-[#70d9eb] transition-transform duration-500 group-hover:-translate-x-1">
            ←
          </span>
          Back to Quill & Ink
        </a>

        <header className="mt-10 border-b border-white/10 pb-9 sm:mt-12 sm:pb-11">
          <h1 className="font-serif text-4xl font-medium leading-tight text-[#f1f4f5] sm:text-5xl md:text-6xl">
            Cancellation & Refunds
          </h1>

          <p className="mt-5 text-sm text-[#879cac]">
            Last Updated: December 24, 2026
          </p>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#b9cbd9] sm:text-lg">
            Clear information about Premium purchases, cancellations, and
            payment problems, so you know what to expect before you buy.
          </p>
        </header>

        <section className="my-8 border-l-2 border-[#c6a15b]/70 bg-[#c6a15b]/[0.055] px-5 py-5 sm:px-7">
          <p className="text-sm font-semibold text-[#dfc58b]">
            Premium at a glance
          </p>

          <p className="mt-2 text-2xl font-semibold text-[#e8d29e]">
            ₹350/~$4{" "}
            <span className="text-base font-normal text-[#b9cbd9]">
              / 30 days
            </span>
          </p>

          <p className="mt-2 text-sm leading-7 text-[#b4c4d2]">
            Fixed-duration access. No automatic renewal. Purchases are
            generally non-refundable once access has been provisioned,
            subject to applicable law.
          </p>
        </section>

        <aside className="my-8 border-l-2 border-[#73d9eb]/60 bg-[#73d9eb]/[0.045] px-5 py-5 sm:px-7">
          <p className="text-sm font-semibold text-[#e8f4f7]">
            Need help with a purchase?
          </p>

          <p className="mt-2 text-sm leading-7 text-[#b4c4d2]">
            If payment was deducted but Premium was not activated, or you
            believe you were charged twice, contact our support team so the
            transaction can be reviewed.
          </p>

          <a
            href="https://discord.gg/3qbKqxBJDa"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 border-b border-[#73d9eb]/35 pb-1 text-sm font-medium text-[#b9dce5] transition-colors duration-500 hover:border-[#73d9eb] hover:text-[#83e2f0]"
          >
            Visit the Support Server
            <span aria-hidden="true">↗</span>
          </a>
        </aside>

        <div className="divide-y divide-white/[0.08]">
          {sections.map((section) => (
            <section
              key={section.title}
              className="py-7 sm:py-8"
            >
              <h2 className="font-serif text-xl font-medium leading-snug text-[#edf2f5] sm:text-2xl">
                {section.title}
              </h2>

              <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#b4c4d2] sm:text-base sm:leading-8">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      section.highlight && index === 1
                        ? "text-lg font-semibold text-[#d8bd78] sm:text-xl"
                        : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-10 border-t border-white/10 pt-8 text-center">
          <p className="font-serif text-lg text-[#dce9f4]">
            Quill & Ink
          </p>

          <p className="mt-2 text-sm text-[#8198ad]">
            Written for communities. Built with care.
          </p>

          <nav
            aria-label="Legal pages"
            className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm"
          >
            <a
              href="/terms"
              className="text-[#9eb6ca] transition-colors duration-500 hover:text-[#73d9eb]"
            >
              Terms & Conditions
            </a>

            <a
              href="/privacy"
              className="text-[#9eb6ca] transition-colors duration-500 hover:text-[#73d9eb]"
            >
              Privacy Policy
            </a>

            <a
              href="/shipping"
              className="text-[#9eb6ca] transition-colors duration-500 hover:text-[#73d9eb]"
            >
              Shipping Policy
            </a>
          </nav>
        </footer>
      </article>
    </main>
  );
}
