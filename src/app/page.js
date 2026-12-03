import SubNavbar from "@/src/components/SubNavbar";
import { buttonVariants } from "@/components/ui/button";
import PlasmaWave from "@/components/PlasmaWave";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SubNavbar />

      <main className="flex-1">
        {/* =========================================================================
            HERO SECTION
           ========================================================================= */}
        <section className="relative isolate pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-[1920px] min-h-[calc(100vh-52px)] mx-auto flex flex-col items-center justify-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          >
            <PlasmaWave
              colors={["#93c5fd", "#e0f2fe"]}
              speed={1}
              bend1={1}
              bend2={0.5}
              thickness={0.3}
              glow={0.9}
              core={0.6}
              mouseInteraction
              speed1={0.05}
              speed2={0.05}
              dir2={1}
              focalLength={1.25}
              rotationDeg={0}
              brightness={1}
              grain={0.03}
              fade={0}
              opacity={1}
              quality={1}
              intro
              lightMode={false}
            />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            {/* Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] border border-[#e5e5ea] text-[#1d1d1f] text-xs font-medium mb-6"></div>

            {/* Display Heading - 56px scale down on mobile */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-[#1d1d1f] leading-[1.2] mb-5">
              Absensi Online <br></br>
              <span className="text-[#0C98F4]">UKM Seni Putroe Phang USK</span>
            </h1>

            {/* Primary & Secondary Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href="/auth/register"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className:
                    "px-7 py-3 sm:w-auto font-semibold text-sm btn-primary transition-all hover:scale-110 rounded-2xl",
                })}
              >
                Aktivasi Akun Anggota
              </a>
              <a
                href="/auth/login"
                className={buttonVariants({
                  variant: "ghost",
                  size: "lg",
                  className:
                    "px-7 py-3 sm:w-auto font-semibold text-sm btn-secondary transition-all hover:scale-110 rounded-2xl",
                })}
              >
                Dashboard
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
