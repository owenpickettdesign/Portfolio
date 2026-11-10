import { motion } from 'motion/react';
import resumePdf from '../../imports/Owen_Pickett_Resume.pdf';

const experience = [
  {
    role: 'Brand Marketing Intern',
    organization: 'Vitamix',
    dates: 'Summer 2026',
    details: [
      'Managed organic social content for Vitamix Commercial, developing posts from agency plans and scheduling through Sprout Social.',
      'Conducted market research and developed a two-week organic social and influencer plan for a product launch in a category new to Vitamix.',
      'Audited the brand’s YouTube channel and presented recommendations to leadership.',
    ],
  },
  {
    role: 'Graphic Design Intern',
    organization: 'Marymount University Athletics',
    dates: 'Aug 2025 — Nov 2025',
    details: [
      'Designed graphics for athletic teams, game promotions, and social media.',
      'Collaborated with athletes and staff to maintain a consistent visual identity across platforms.',
    ],
  },
  {
    role: 'Content Creator',
    organization: '@justasnowguy',
    dates: 'Apr 2024 — Present',
    details: [
      'Built and manage a mountaineering and outdoor content platform with more than 65,000 followers.',
      'Produce, shoot, and edit short- and long-form video with custom sound design and color grading.',
    ],
  },
  {
    role: 'Freelance Graphic Designer',
    organization: 'Berkshire Hathaway',
    dates: 'Jan 2020 — Present',
    details: [
      'Create promotional flyers, social graphics, and marketing materials for real estate listings.',
      'Maintain consistent visual branding tailored to each listing and target audience.',
    ],
  },
];

const skills = [
  'Adobe Premiere Pro',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Video Editing',
  'Motion Graphics',
  'Branding & Marketing Design',
  'Social Media Strategy',
  'Sprout Social',
  'Meta Ads Manager',
  'Copywriting',
];

export function About() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-paper px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between border-b border-ink/10 pb-5">
          <p className="text-base text-ink">About</p>
          <a
            href={resumePdf}
            download="Owen_Pickett_Resume.pdf"
            className="text-sm text-ink/55 underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-40"
          >
            Download résumé
          </a>
        </div>

        <section className="py-14">
          <div className="max-w-3xl space-y-5 text-base leading-7 text-ink/70">
            <p>
              I’m a graphic design senior at Marymount University with professional experience
              in brand marketing, collegiate athletics, real estate, and social media content.
            </p>
            <p>
              My work includes graphic design, video production, content strategy, and campaign
              planning. I’m currently seeking full-time opportunities in graphic design,
              marketing, or video editing.
            </p>
          </div>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-8 text-xl font-normal text-ink">Experience</h2>
          <div className="space-y-10">
            {experience.map(item => (
              <article key={`${item.organization}-${item.role}`}>
                <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-base font-medium text-ink">{item.role}</h3>
                    <p className="mt-1 text-sm text-ink/60">{item.organization}</p>
                  </div>
                  <p className="mt-2 shrink-0 text-sm text-ink/45 sm:mt-0">{item.dates}</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-ink/65">
                  {item.details.map(detail => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Education</h2>
          <p className="text-base font-medium text-ink">Marymount University</p>
          <p className="mt-2 text-base leading-7 text-ink/65">
            B.A., Graphic and Media Design · 2023 — Present
            <br />
            3.8 GPA · 6× Dean’s List
          </p>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Skills</h2>
          <p className="max-w-3xl text-base leading-7 text-ink/65">{skills.join(' · ')}</p>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Leadership</h2>
          <div className="space-y-2 text-base leading-7 text-ink/65">
            <p>Men’s Volleyball Team Captain, Marymount University</p>
            <p>Content Support, Marymount Men’s Golf & Volleyball</p>
            <p>Assistant Coach, St. James Volleyball</p>
            <p>SaintsStrong Leadership Club</p>
          </div>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Contact</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-base text-ink/65">
            <a
              href="mailto:owentpickett@gmail.com"
              className="underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-40"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/owen-pickett-48a280270/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-40"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/owentpickett"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-40"
            >
              Instagram
            </a>
          </div>
        </section>
      </div>
    </motion.main>
  );
}
