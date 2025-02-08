import { Metadata } from "next";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const title = "Terms of Service | Design Agency";
  const description = "Clear and transparent terms governing the use of our services. We believe in honest communication and mutual understanding.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-terms.jpg`,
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

export default function Terms() {
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Terms of Service</h1>
        <p className="text-dark-600 dark:text-gray-400">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <section className="mb-16">
          <h2>Agreement to Terms</h2>
          <p>
            By accessing our website and using our services, you agree to be bound by these 
            Terms of Service. If you disagree with any part of these terms, you may not 
            access our services.
          </p>
        </section>

        <section className="mb-16">
          <h2>Services</h2>
          <p>
            We provide digital design and development services, including but not limited to:
          </p>
          <ul>
            <li>User Interface Design</li>
            <li>User Experience Design</li>
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>Design Systems</li>
            <li>Brand Identity</li>
          </ul>
          <p>
            The deliverables, timeline, and specific terms for each project will be 
            outlined in a separate service agreement.
          </p>
        </section>

        <section className="mb-16">
          <h2>Intellectual Property</h2>
          <h3>Your Content</h3>
          <p>
            You retain all rights to any content, materials, or intellectual property 
            you provide to us during the project. You grant us a license to use these 
            materials solely for the purpose of providing our services.
          </p>

          <h3>Our Work</h3>
          <p>
            Upon full payment, you receive ownership rights to the final deliverables 
            as specified in the service agreement. We retain the right to:
          </p>
          <ul>
            <li>Include the project in our portfolio</li>
            <li>Describe our work on the project in case studies</li>
            <li>Use non-confidential aspects in our marketing</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2>Payment Terms</h2>
          <p>
            Our payment terms are structured as follows:
          </p>
          <ul>
            <li>50% upfront deposit to commence work</li>
            <li>25% at project midpoint</li>
            <li>25% upon project completion</li>
            <li>Payment is due within 14 days of invoice date</li>
            <li>All prices are in USD unless otherwise specified</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2>Project Process</h2>
          <p>
            Our design process follows these key stages:
          </p>
          <ol>
            <li>Discovery and Requirements Gathering</li>
            <li>Research and Strategy</li>
            <li>Design Concepts and Iterations</li>
            <li>Development and Implementation</li>
            <li>Testing and Quality Assurance</li>
            <li>Delivery and Handover</li>
          </ol>
          <p>
            Each stage requires your timely feedback and approval to proceed.
          </p>
        </section>

        <section className="mb-16">
          <h2>Revisions and Changes</h2>
          <p>
            Our service agreements include:
          </p>
          <ul>
            <li>Two rounds of revisions for design work</li>
            <li>Bug fixes during the warranty period</li>
            <li>Additional revisions at our standard hourly rate</li>
          </ul>
          <p>
            Significant changes to project scope may require a separate agreement.
          </p>
        </section>

        <section className="mb-16">
          <h2>Confidentiality</h2>
          <p>
            We maintain strict confidentiality regarding:
          </p>
          <ul>
            <li>Project details and specifications</li>
            <li>Business information</li>
            <li>User data and analytics</li>
            <li>Proprietary technology</li>
          </ul>
          <p>
            Specific confidentiality terms will be outlined in the service agreement.
          </p>
        </section>

        <section className="mb-16">
          <h2>Termination</h2>
          <p>
            Either party may terminate the agreement with written notice if:
          </p>
          <ul>
            <li>The other party breaches the agreement</li>
            <li>Project requirements change significantly</li>
            <li>Circumstances prevent project completion</li>
          </ul>
          <p>
            Payment will be due for work completed up to the termination date.
          </p>
        </section>

        <section className="mb-16">
          <h2>Limitation of Liability</h2>
          <p>
            Our liability is limited to the total amount paid for services. We are not 
            liable for indirect, consequential, or incidental damages.
          </p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>
            For questions about these terms, please contact us at:
          </p>
          <p>
            Email: legal@useefficiently.com<br />
            Address: 123 Design Street, San Francisco, CA 94105<br />
            Phone: +1 (555) 123-4567
          </p>
        </section>
      </div>
    </>
  );
} 