import Header from "@/components/Header";
import ComingSoonHero from "@/components/ComingSoonHero";
import BackgroundNoStars from "@/components/ui/BackgroundNoStars";

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundNoStars />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <ComingSoonHero />
      </div>
    </div>
  );
}