import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Services />
      <Portfolio />
    </main>
  );
}
