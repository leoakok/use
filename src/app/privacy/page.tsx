import PageComponent from "@/components/PageComponent";
import { Metadata } from "next";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const title = "Privacy Policy | Design Agency";
  const description =
    "Our commitment to protecting your privacy and personal data. Clear, honest, and transparent information about how we handle your data.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-privacy.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function Privacy() {
  return (
    <PageComponent
      title="Privacy Policy"
      description={`Last updated: ${new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })}`}
    >
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <section className="mb-16">
          <h2>Our Commitment</h2>
          <p>
            We believe in honest and transparent communication about how we
            handle your data. This privacy policy explains what information we
            collect, why we collect it, and how we use it.
          </p>
        </section>

        <section className="mb-16">
          <h2>Information We Collect</h2>
          <h3>Information you provide to us:</h3>
          <ul>
            <li>Contact information (name, email, phone number)</li>
            <li>Project requirements and specifications</li>
            <li>Communication preferences</li>
          </ul>

          <h3>Information we automatically collect:</h3>
          <ul>
            <li>Device information</li>
            <li>Usage data</li>
            <li>IP address</li>
            <li>Cookies and similar technologies</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2>How We Use Your Information</h2>
          <p>We use your information for the following purposes:</p>
          <ul>
            <li>To provide and improve our services</li>
            <li>To communicate with you about your projects</li>
            <li>
              To send you updates and marketing communications (with your
              consent)
            </li>
            <li>To analyze and improve our website performance</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2>Data Protection</h2>
          <p>
            We implement appropriate technical and organizational measures to
            protect your personal data against unauthorized or unlawful
            processing, accidental loss, destruction, or damage.
          </p>
        </section>

        <section className="mb-16">
          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
            <li>Request transfer of your data</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2>Cookies</h2>
          <p>
            We use cookies to improve your experience on our website. You can
            control cookies through your browser settings. Essential cookies
            cannot be disabled as they are necessary for the website to function
            properly.
          </p>
          <p className="text-dark-600 dark:text-gray-400">
            A &ldquo;cookie&rdquo; is a small text file that websites save on
            your computer or mobile device.
          </p>
        </section>

        <section className="mb-16">
          <h2>Third-Party Services</h2>
          <p>We use trusted third-party services for:</p>
          <ul>
            <li>Analytics (Google Analytics)</li>
            <li>Email communication (SendGrid)</li>
            <li>Project management (Airtable)</li>
            <li>File storage (AWS S3)</li>
          </ul>
          <p>
            These services have their own privacy policies and handle your data
            according to their respective terms.
          </p>
        </section>

        <section className="mb-16">
          <h2>Updates to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify
            you of any changes by posting the new policy on this page and
            updating the &ldquo;Last updated&rdquo; date.
          </p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or our data
            practices, please contact us at:
          </p>
          <p>
            Email: privacy@useefficiently.com
            <br />
            Address: 123 Design Street, San Francisco, CA 94105
            <br />
            Phone: +1 (555) 123-4567
          </p>
        </section>
      </div>
    </PageComponent>
  );
}
