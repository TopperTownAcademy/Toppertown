import type { Metadata } from "next";
import ChristmasEventSection from "@/components/ChristmasEventSection";

export const metadata: Metadata = {
  title: "Christmas Competitions 2026: Paint, Quiz & Spell Bee | Topper Town Academy",
  description: "Register for Christmas Competitions 2026 at Topper Town Academy. Painting, Quiz, and Spell Bee for kids and teens. Open to anyone, cash prizes, certificates, and mementos!",
  keywords: "Christmas Competitions 2026, Painting Competition Chennai, Quiz Competition, Spell Bee Competition, Topper Town Academy",
};

export default function EventsPage() {
  return (
    <div className="pt-24 min-h-screen">
      <ChristmasEventSection isStandalonePage={true} />
    </div>
  );
}

