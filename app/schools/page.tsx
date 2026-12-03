import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import OfferCards, { type Offer } from "@/components/OfferCards";

export const metadata: Metadata = {
  title: "For schools | Backstory",
  description:
    "Learn the craft of storytelling through stories only you can tell. Talks, workshops and the Student Story Slam.",
};

const SLAM_URL = "https://www.hongkongstories.com/student-story-slam";

const formats: Offer[] = [
  {
    title: "Talk",
    length: "45 minutes · Up to 200 students",
    summary: "Practical tips on storytelling through entertaining, relatable personal stories that make students realise they have stories too.",
    text: [
      "An introduction to the what, why and how of telling stories from our lives. Relatable, personal stories are broken down to reveal a simple storytelling structure. Interactive elements help students start spotting stories in their own lives, and leave them inspired to shape and share stories that matter to them.",
    ],
    card: "border border-line border-l-[6px] border-l-ember bg-panel text-cream",
    accent: "text-ember",
    img: "/images/schools-talk.jpg",
    alt: "Niharika giving her Seeds to Stories talk to a full school hall",
  },
  {
    title: "Workshops",
    length: "90 minutes · Up to 30 students",
    summary: "Students learn the craft of storytelling by collaboratively working on their own stories.",
    parts: [
      {
        title: "Find Your Stories",
        text: "Students are led through the process of discovering story ideas from their lives and shaping them into narratives that engage listeners. They work together to help each other find plot and scene details that transport the listener to the centre of the story. At the end of the workshop, each student has a story to tell.",
      },
      {
        title: "Develop Your Story",
        text: "For students to get thoughtful, actionable feedback on their stories from the perspective of listeners. Students come with a loose narrative or skeleton of a story from their life. Working in pairs and groups, they swap stories and learn to listen with intention, with guided facilitation. The group's questions, comments and observations give each storyteller new insight into the strengths and flaws of their story. Students leave equipped to polish it into a cohesive narrative. It's also a wonderful exercise to build trust in a classroom.",
      },
      {
        title: "Find Your Voice",
        text: "Explores the idea of an artist's voice and invites students to notice and develop their own. A moderated discussion on what voice means, then exercises that reveal their voice across different forms of expression: spoken, written, visual. It ends with reflections on their own voice and ways to keep exploring it in their existing projects. A chance to build creative confidence and instincts, especially important in the AI era.",
      },
    ],
    card: "border border-line border-l-[6px] border-l-sun bg-panel text-cream",
    accent: "text-sun",
    img: "/images/schools-workshop-1.jpg",
    alt: "Niharika helping students write their stories in a workshop",
  },
  {
    title: "Longer programmes",
    length: "Multi-session",
    summary: "Courses that end in a show, and storytelling and creative writing ECAs.",
    text: [
      "Multi-session courses that end in a show. Storytelling and creative writing are also taught in ECA programmes with PressStart Academy.",
    ],
    card: "border border-line border-l-[6px] border-l-ember bg-panel text-cream",
    accent: "text-ember",
    img: "/images/schools-workshop-2.jpg",
    alt: "A student sharing a story with the group during a talk",
  },
];

const strip = [
  { src: "/images/schools-talk.jpg", alt: "Niharika giving her Seeds to Stories talk to a full school hall" },
  { src: "/images/schools-workshop-1.jpg", alt: "Niharika helping students write their stories in a workshop" },
  { src: "/images/schools-workshop-2.jpg", alt: "A student sharing a story with the group during a talk" },
];

const schools = [
  "Malvern College",
  "Canadian International School",
  "Po Leung Kuk Centenary College",
  "PHC Wing Kwong College",
  "Renaissance College",
  "The University of Hong Kong",
  "Hong Kong Metropolitan University",
  "PressStart Academy",
];

const quotes = [
  {
    text: "Niharika's workshop with our students exceeded our expectations. She instantly grabbed their attention and engaged their interest. The activities were thoughtful and challenging yet accessible. The students were highly engaged throughout the workshop and each came away with interesting material to work with. We definitely plan to get her to come back!!",
    by: "Juliette, Teacher, Canadian International School",
  },
  {
    text: "Niharika, with her superb storytelling techniques, demonstrated live how tiny moments in life can develop into bewitching stories… Students enjoyed the activity a lot and applied what they learned to construct narratives of their own that were appealing to all participants.",
    by: "Sally, Teacher, Po Leung Kuk Centenary College",
  },
  {
    text: "Niharika is a captivating storyteller who brings her stories to life with energy and charm. Throughout the talk she gave, she successfully kept even the less active students engaged from start to finish using her humor and emotion.",
    by: "Sam, Teacher, PHC Wing Kwong College",
  },
];

export default function Schools() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        {/* Intro */}
        <section className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-[200px] w-[200px] rounded-full bg-sun md:h-[280px] md:w-[280px]"
          />
          <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pb-20 md:pt-16">
            <div className="min-w-0 flex-[1_1_440px]">
              <h1 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">
                Learn the craft of storytelling through stories only you can tell.
              </h1>
              <p className="mt-5 max-w-[560px] font-display text-[20px] font-light">
                Students start spotting stories in their own lives, and leave inspired to shape and share
                them.
              </p>
              <p className="mt-4 font-display text-[15px] font-medium text-muted">Ages 13+ · In English</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center rounded-md bg-sun px-6 font-display text-[15px] font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  Plan a session
                </a>
                <a
                  href={SLAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center rounded-md border-[1.5px] border-cream/60 px-6 font-display text-[15px] font-semibold text-cream transition-colors hover:border-cream"
                >
                  Join the Story Slam
                </a>
              </div>
            </div>
            <div className="relative min-w-0 flex-[1_1_380px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-10 -left-10 h-[170px] w-[170px] rounded-full bg-ember"
              />
              <img
                src="/images/schools-hero.jpg"
                alt="Student storytellers, judges and audience at the Student Story Slam 2026"
                className="relative block aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Ways to work together */}
        <section className="mx-auto max-w-[1200px] px-4 pb-16 sm:px-6 md:pb-20">
          <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em] md:text-[30px]">
            Ways to work together
          </h2>
          <OfferCards offers={formats} />
          <div className="mt-5 grid gap-4 sm:grid-cols-3 md:hidden">
            {strip.map((s) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                className="block aspect-[4/3] w-full rounded-xl object-cover"
              />
            ))}
          </div>
        </section>

        {/* Worked with and quotes */}
        <section className="mx-auto max-w-[1200px] px-4 pb-16 sm:px-6 md:pb-20">
          <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em] md:text-[30px]">
            Worked with
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {schools.map((s) => (
              <li key={s} className="rounded-md border border-line bg-panel px-4 py-2 font-display text-[15px]">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {quotes.map((q, i) => (
              <figure key={q.by} className="rounded-xl border border-line bg-panel p-7">
                <blockquote className="font-display text-[17px] font-light leading-[1.55]">
                  “{q.text}”
                </blockquote>
                <figcaption className={`mt-4 text-[15px] font-semibold ${i % 2 === 0 ? "text-ember" : "text-sun"}`}>
                  {q.by}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Student Story Slam */}
        <section className="relative overflow-hidden bg-sun text-ink">
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-ember"
          />
          <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-4 py-16 sm:px-6 md:py-20">
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em] md:text-[30px]">
                Student Story Slam
              </h2>
              <p className="mt-3 max-w-[560px] text-[19px]">
                An annual inter-school storytelling competition organised by Hong Kong Stories. In
                2026, 96 students from 30 schools took part, with the final round at the Fringe Club.
              </p>
              <dl className="mt-6 flex gap-10 font-display">
                <div>
                  <dt className="text-[15px] font-medium">Students</dt>
                  <dd className="text-[48px] font-bold leading-none">96</dd>
                </div>
                <div>
                  <dt className="text-[15px] font-medium">Schools</dt>
                  <dd className="text-[48px] font-bold leading-none">30</dd>
                </div>
              </dl>
              <a
                href={SLAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center rounded-md bg-ink px-6 font-display text-[15px] font-semibold text-cream transition-opacity hover:opacity-90"
              >
                Join the Story Slam
              </a>
            </div>
            <div className="min-w-0 flex-[1_1_380px]">
              <img
                src="/images/story-slam-performers.jpg"
                alt="Six student storytellers performing at the Student Story Slam"
                className="block h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </section>

        <ContactSection intro="Every session can be shaped around your students, your curriculum and the time you have. Get in touch to plan yours." />
      </main>
      <Footer />
    </>
  );
}
