
// export default function Home() {
//   return (
//     <main className="container-shell flex min-h-screen flex-col">

import AcademicFoundationSection from "@/sections/academic-foundation/academic-foundation-section";
import { BlogSection } from "@/sections/blog/blog-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { EngineerProfileSection } from "@/sections/engineer-profile/engineer-profile-section";
import EngineeringLabSection from "@/sections/engineering-lab/engineering-lab-section";
import { HeroSection } from "@/sections/hero/hero-section";
import { ProfessionalOperationsSection } from "@/sections/professional-operations/professional-operations-section";
import SystemDeploymentsSection from "@/sections/system-deployments/system-deployments-section";
import { TechnicalArsenalSection } from "@/sections/technical-arsenal/technical-arsenal-section";


//       {/* Initial Hero Scaffold */}
//       <section className="flex flex-1 flex-col justify-center py-24 sm:py-32">
//         <p className="mb-6 text-sm font-medium tracking-[0.2em] text-primary">
//           ENGINEERING / AUTOMATION / SYSTEMS
//         </p>

//         <h1 className="max-w-4xl text-balance font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
//           Building practical
//           <span className="text-primary"> digital solutions.</span>
//         </h1>

//         <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
//           I&apos;m Md. Ashaduzzaman Ashik, a Computer Science and
//           Engineering graduate interested in software development,
//           backend engineering, and business automation.
//         </p>

//         <div className="mt-10 flex flex-wrap gap-3">
//           <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-muted-foreground-foreground">
//             Full-Stack Development
//           </span>

//           <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-muted-foreground-foreground">
//             Backend Engineering
//           </span>

//           <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-muted-foreground-foreground">
//             Business Automation
//           </span>
//         </div>
//       </section>
//     </main>
//   );
// }
export default function Home() {
  return (
    <>
      <HeroSection />
      <EngineerProfileSection />
      <TechnicalArsenalSection />
      <ProfessionalOperationsSection />
      <AcademicFoundationSection />
      <BlogSection />
      <SystemDeploymentsSection />
      <EngineeringLabSection />
      <ContactSection />
    </>
  );
}