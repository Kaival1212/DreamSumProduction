import ProducedClient from "./ProducedClient";

export const metadata = {
  title: "Produced | Dreamsum Studios Film Portfolio",
  description: "Completed films from Dreamsum Studios: Goodbye Sunshine (Cannes Indie Shorts Festival Selected) and Save The Confetti (proof-of-concept short for An Irish Heart).",
  openGraph: {
    title: "Produced | Dreamsum Studios",
    description: "Completed films from Dreamsum Studios — Goodbye Sunshine and Save The Confetti.",
    images: [{ url: "/goodbyesun.png", alt: "Goodbye Sunshine - Cannes Selected Short Film" }],
    url: "https://www.dreamsumproductions.co.uk/produced",
  },
};

export default function ProducedPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Dreamsum Studios Produced Films",
            "description": "Completed films produced by Dreamsum Studios",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Goodbye Sunshine", "url": "https://www.dreamsumproductions.co.uk/slate/goodbye-sunshine" },
              { "@type": "ListItem", "position": 2, "name": "Save The Confetti", "url": "https://www.dreamsumproductions.co.uk/produced/save-the-confetti" }
            ]
          })
        }}
      />
      <ProducedClient />
    </>
  );
}
