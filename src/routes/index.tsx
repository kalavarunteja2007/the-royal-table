import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { MenuSection } from "@/components/site/MenuSection";
import { Offers } from "@/components/site/Offers";
import { Signature } from "@/components/site/Signature";
import { Reviews } from "@/components/site/Reviews";
import { Reservation } from "@/components/site/Reservation";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { CustomCursor, FloatingActions, Loader } from "@/components/site/Extras";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Royal Table — Luxury Fine Dining in Hyderabad" },
      {
        name: "description",
        content:
          "Royal Indian heritage meets European craft. Explore our interactive menu book, today's offers and reserve your table at The Royal Table, Hyderabad.",
      },
      { property: "og:title", content: "The Royal Table — An Experience Beyond Taste" },
      {
        property: "og:description",
        content: "Open our 3D menu book, discover signature dishes and reserve a candlelit table in Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Offers />
        <Signature />
        <Reviews />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
