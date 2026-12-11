import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";
import Navbar from "../component/common/NavBars/Navbar";
import Footer from "../component/common/Footer";
import { SearchProvider } from "@/contexts/searchContext";
import parse from 'html-react-parser'
import { getAllProjects } from "@/lib/services/project.service";
import { getTag } from "@/lib/services/tags.service";



const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ASSENT",
  description: "",

  openGraph: {
    type: "website",
  },

  other: {
    "business:contact_data:street_address": "Dubai Industrial City",
    "business:contact_data:locality": "Dubai",
    "business:contact_data:region": "Dubai",
    "business:contact_data:postal_code": "38436",
    "business:contact_data:country_name": "United Arab Emirates (the)",
    "business-profile-verification": "kZYtNRwSheXGR54D1B1YtF2A86rbQa5H9LpxOxGpuVY",
  },
};

// export const dynamic = 'force-dynamic';

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {



  const projectData = await getAllProjects();
  const categories = projectData.categories.map((item: { name: string; slug: string; }) => {
    return {
      name: item.name,
      slug: item.slug,
    }
  });

  const tagData = { tag: await getTag() };
// const organizationSchema = {
//   "@context": "https://schema.org",
//   "@type": "Organization",
//   "@id": "https://www.assentsteel.com/#organization",
//   name: "Assent Steel",
//   legalName: "ASSENT STEEL INDUSTRIES L.L.C",
//   url: "https://www.assentsteel.com/",
//   logo: "https://www.assentsteel.com/assets/img/logo.svg",
//   description:
//     "Dubai-based structural steel company providing steel engineering, fabrication, blasting, painting, fireproofing and erection services since 2008.",
//   foundingDate: "2008",
//   address: {
//     "@type": "PostalAddress",
//     streetAddress: "Saih Shuaib 4, Dubai Industrial City",
//     postOfficeBoxNumber: "38436",
//     addressLocality: "Dubai",
//     addressRegion: "Dubai",
//     addressCountry: "AE",
//   },
//   telephone: "+971-4-247-1200",
//   email: "info@assentsteel.com",
//   contactPoint: {
//     "@type": "ContactPoint",
//     contactType: "sales",
//     telephone: "+971-4-247-1200",
//     email: "contactus@assentsteel.com",
//   },
//   sameAs: [
//     "https://www.linkedin.com/company/assentsteel/",
//     "https://www.facebook.com/assentsteel/",
//     "https://www.instagram.com/assentsteel/",
//     "https://www.youtube.com/@assentsteel",
//   ],
// };
//   const websiteSchema = {
//     "@context": "https://schema.org",
//     "@type": "WebSite",
//     "@id": "https://www.assentsteel.com/#website",
//     url: "https://www.assentsteel.com/",
//     name: "Assent Steel",
//     publisher: {
//       "@id": "https://www.assentsteel.com/#organization",
//     },
//   };
  return (
    <html lang="en">
      {tagData?.tag && <head>

        {parse(tagData?.tag?.headerScript || "")}
        
      </head>}
      <body className={`${poppins.variable} font-poppins antialiased`}>
        {tagData?.tag && <>{parse(tagData?.tag?.bodyScript || "")}</>}
        {/* <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        /> */}
        <SearchProvider>
          <Navbar categories={categories} />
          {children}
          <Footer />
        </SearchProvider>
      </body>
    </html>
  );
}
