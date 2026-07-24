import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Highlights } from "@/components/sections/Highlights";
import { Committees } from "@/components/sections/Committees";
import { Agenda } from "@/components/sections/Agenda";
import { Register } from "@/components/sections/Register";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Highlights />
      <Committees />
      <Agenda />
      <Register />
      <FAQ />
    </main>
  );
}
