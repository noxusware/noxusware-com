import JsonLd from "@/components/seo/JsonLd";
import { getCareerText } from "@/lib/pages/career";
import { breadcrumbs, companyAddress, pageMetadata, siteUrl, SITE_NAME, SITE_URL } from "@/lib/site";

const description =
  "Two open jobs at Noxusware in Pune, both on-site: website developer and on-site salesperson. See the pay, what each job involves and how to apply.";

const text = getCareerText("en");

/** Lets the open jobs appear in Google's job search. Remove a job here when it is filled. */
const jobs = [
  { job: text.developer, id: "job-developer", monthly: 20000 },
  { job: text.sales, id: "job-sales", monthly: 10000 },
].map(({ job, id, monthly }) => ({
  "@type": "JobPosting",
  title: job.title,
  description: [
    `<p>${job.summary}</p>`,
    `<p>${text.duties}:</p><ul>${job.duties.map((duty) => `<li>${duty}</li>`).join("")}</ul>`,
    `<p>${text.helps}: ${job.helps}</p>`,
    `<ul>${job.skills.map((skill) => `<li>${skill.replace("&", "&amp;")}</li>`).join("")}</ul>`,
    `<p>Pay: ${job.pay}</p>`,
  ].join(""),
  identifier: { "@type": "PropertyValue", name: SITE_NAME, value: id },
  // The day both jobs first appeared on this page.
  datePosted: "2026-12-08",
  hiringOrganization: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL, logo: siteUrl("/logo.png") },
  jobLocation: { "@type": "Place", address: companyAddress },
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "INR",
    value: { "@type": "QuantitativeValue", value: monthly, unitText: "MONTH" },
  },
  url: siteUrl("/career/"),
}));

export const metadata = pageMetadata({ title: "Jobs in Pune: website developer and sales | Noxusware", description });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        items={[
          breadcrumbs(["Career", "/career/"]),
          ...jobs,
        ]}
      />
      {children}
    </>
  );
}
