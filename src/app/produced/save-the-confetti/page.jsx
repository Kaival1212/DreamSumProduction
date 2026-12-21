import SaveTheConfettiClient from "./SaveTheConfettiClient";

export const metadata = {
  title: "Save The Confetti | Dreamsum Studios",
  description: "Save The Confetti is a produced proof-of-concept short film based on An Irish Heart — a romantic comedy about Maria, torn between stability and the thrill of risk.",
  openGraph: {
    title: "Save The Confetti | A Dreamsum Productions Film",
    description: "A proof-of-concept short film based on An Irish Heart, now produced by Dreamsum Studios.",
    images: [{ url: "/savetheconfetti.jpeg", alt: "Save The Confetti - Official Poster" }],
    url: "https://www.dreamsumproductions.co.uk/produced/save-the-confetti",
  },
};

export default function SaveTheConfettiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Movie",
            "name": "Save The Confetti",
            "description": "A proof-of-concept short film based on An Irish Heart. Maria, a 30-something Irish actress, is torn between stability with her fiancé Jamie and the thrill of risk with musician Freddie.",
            "genre": ["Romantic Comedy", "Short Film"],
            "inLanguage": "en",
            "image": "https://www.dreamsumproductions.co.uk/savetheconfetti.jpeg",
            "productionCompany": { "@type": "Organization", "name": "Dreamsum Studios" },
            "author": { "@type": "Person", "name": "S.J. Horan" }
          })
        }}
      />
      <SaveTheConfettiClient />
    </>
  );
}
