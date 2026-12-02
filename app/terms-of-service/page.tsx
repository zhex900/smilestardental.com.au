import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read Smile Star Dental’s privacy policy to learn how we collect, use, retain and protect personal information.",
  path: "/terms-of-service",
});

export default function PrivacyPolicy() {
  return (
    <div className="bg-gray-50 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <article className="mx-auto max-w-3xl rounded-2xl bg-white px-6 py-10 shadow-sm md:px-12 md:py-12">
          <h1 className="mb-8 text-3xl font-bold text-gray-900 md:text-4xl">
            Privacy Policy
          </h1>
          <div className="space-y-6 leading-relaxed text-gray-600">
            <p>
              Your privacy is important to us. It is Smile Star Dental’s policy
              to respect your privacy regarding any information we may collect
              from you across our website, Smile Star Dental, and other sites we
              own and operate.
            </p>
            <p>
              We only ask for personal information when we truly need it to
              provide a service to you. We collect it by fair and lawful means,
              with your knowledge and consent. We also let you know why we’re
              collecting it and how it will be used.
            </p>
            <p>
              We only retain collected information for as long as necessary to
              provide you with your requested service. What data we store, we’ll
              protect within commercially acceptable means to prevent loss and
              theft, as well as unauthorised access, disclosure, copying, use or
              modification.
            </p>
            <p>
              We don’t share any personally identifying information publicly or
              with third-parties, except when required to by law.
            </p>
            <p>
              Our website may link to external sites that are not operated by us.
              Please be aware that we have no control over the content and
              practices of these sites, and cannot accept responsibility or
              liability for their respective privacy policies.
            </p>
            <p>
              You are free to refuse our request for your personal information,
              with the understanding that we may be unable to provide you with
              some of your desired services.
            </p>
            <p>
              Your continued use of our website will be regarded as acceptance
              of our practices around privacy and personal information. If you
              have any questions about how we handle user data and personal
              information, feel free to{" "}
              <Link
                href="/contact"
                className="font-medium text-gray-900 underline underline-offset-4 hover:text-gold-600"
              >
                contact us
              </Link>
              .
            </p>
            <p>
              This policy is effective as of{" "}
              <time dateTime="2026-12-02">2 December 2026</time>.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
