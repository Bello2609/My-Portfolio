export default function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bello Hadi",
    url: "https://bellohadi.vercel.app/",
    jobTitle: "Software Engineer",
    description:
      "Full-stack software engineer specializing in web applications, mobile apps, backend systems and API development.",
    knowsAbout: [
      "Software Engineering",
      "Web Development",
      "React",
      "Node.js",
      "NestJS",
      "MongoDB",
      "API Development",
      "Mobile App Development",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}