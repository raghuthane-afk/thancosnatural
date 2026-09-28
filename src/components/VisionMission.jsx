// components/VisionMission.jsx
import { FaQuoteLeft, FaCheckCircle, FaHandshake, FaBullseye, FaUsers } from "react-icons/fa";

export default function VisionMission() {
  return (
    <section className="mx-auto w-full max-w-7xl py-10">
      {/* Top band: About + quote + bullets */}
      <div className="grid gap-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:grid-cols-2 md:p-8">
        {/* Left: section eyebrow + heading + body */}
        <div>
          <span className="inline-block rounded-full border border-green-500/40 bg-green-50 px-3 py-1 text-xs font-semibold tracking-wide text-green-600">
            ABOUT THANCO’S
          </span>

          <h3 className="mt-4 text-2xl font-extrabold leading-tight text-neutral-900 md:text-3xl">
            CRAFTING EXCELLENCE IN EVERY SCOOP
          </h3>

          <p className="mt-3 text-sm leading-6 text-neutral-700 md:text-base">
            Since 2006, Thanco’s Natural Ice Creams has focused on authentic, nature-inspired flavours made with
            farm-fresh ingredients and zero artificial colours or preservatives. From a single outlet to 100+ stores across
            India, our commitment remains the same—pure taste, honest recipes, and memorable experiences.
          </p>
        </div>

        {/* Right: quote + bullets */}
        <div>
          <div className="rounded-lg bg-neutral-50 p-4 ring-1 ring-black/5">
            <p className="flex items-start gap-2 text-sm font-semibold text-neutral-900 md:text-base">
              <FaQuoteLeft className="mt-1 shrink-0 text-green-500" />
              <span>
                “At Thanco’s, long-term trust and quality are non-negotiable. We delight every generation with
                authentic flavours, crafted with integrity and innovation.”
              </span>
            </p>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-neutral-800">
            {[
              "Quality control systems; uncompromising standards",
              "Professional teams, consistent service",
              "Responsible sourcing; support for local communities",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-emerald-500" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom band: 3 cards like your screenshot */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {/* Our Mission */}
        <Card
          icon={<FaHandshake />}
          title="OUR MISSION"
          lines={[
            "Deliver superior taste and quality—no artificial flavours or preservatives",
            "Build a sustainable, ethical supply chain that supports local farmers",
            "Create memorable experiences through innovation, service, and design",
            "Empower partners with a scalable, profitable franchise model",
            "Spread the love for nature-inspired ice creams across India and the world",
          ]}
        />

        {/* Our Vision */}
        <Card
          icon={<FaBullseye />}
          title="OUR VISION"
          lines={[
            "Be India’s most loved and trusted nature-inspired ice cream brand",
            "Delight every generation with authentic flavours and quality",
            "Build a global identity that celebrates natural indulgence",
          ]}
        />

        {/* Our Support */}
        <Card
          icon={<FaUsers />}
          title="OUR SUPPORT"
          lines={[
            "Dedicated partner success & training",
            "Standardised operations and marketing playbooks",
            "On-time supply chain and continuous R&D",
          ]}
        />
      </div>
    </section>
  );
}

function Card({ icon, title, lines }) {
  return (
    <div className="rounded-xl bg-white p-6 text-neutral-800 shadow-sm ring-1 ring-black/5">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-600">
        <span className="text-xl">{icon}</span>
      </div>
      <h4 className="text-sm font-extrabold tracking-wide text-neutral-900">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-neutral-700">
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </p>
    </div>
  );
}
