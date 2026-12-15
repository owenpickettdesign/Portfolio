import { motion } from 'motion/react';
import resumePdf from '../../imports/Owen_Pickett_Resume.pdf';
import { ScrollCue } from './ScrollCue';

const experience = [
  {
    role: 'Brand Marketing Intern',
    organization: 'Vitamix',
    dates: 'Summer 2026',
    details: [
      'Managed organic social content for Vitamix Commercial, developing posts from agency plans and scheduling through Sprout Social.',
      'Conducted market research and developed a two-week organic social and influencer plan for a product launch in a category new to Vitamix.',
      'Audited the brand’s YouTube channel and presented recommendations to leadership.',
      'Independently requested access to social reporting tools to track content performance and inform future strategy.',
      'Organized an intern lunch and launched an opportunity for interns to appear as talent in social media shoots.',
    ],
  },
  {
    role: 'Photographer, Videographer & Graphic Designer',
    organization: 'Marymount Athletic Teams',
    dates: '2025 — Present',
    details: [
      'Produce photography, videography, and graphic design content for Marymount athletic teams, including Men’s Volleyball.',
      'Capture and edit sports photography, promotional videos, and social media content highlighting athletes, team culture, and competition.',
      'Collaborate with athletes and coaching staff to support team branding and audience engagement.',
    ],
  },
  {
    role: 'Content Creator',
    organization: '@justsnowguy',
    dates: 'Apr 2024 — Present',
    details: [
      'Independently built an outdoor adventure social media account to more than 65,000 followers through original content.',
      'Plan, film, and edit short-form videos, incorporating storytelling, color grading, and sound design.',
      'Use audience engagement and platform trends to guide content decisions.',
    ],
  },
  {
    role: 'Freelance Photographer & Videographer',
    organization: 'Independent',
    dates: '2026 — Present',
    details: [
      'Created and managed Why.Marymount, an independent social media campaign highlighting student experiences through original video content and digital storytelling.',
      'Provided event photography and videography for the Nick Arrington Turkey Trot, delivering edited photos and a video recap.',
      'Manage projects from planning and production through editing and final content delivery.',
    ],
  },
];

const skills = [
  'Adobe Premiere Pro',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe InDesign',
  'Adobe Lightroom',
  'DaVinci Resolve',
  'Video Editing',
  'Photography',
  'Color Grading',
  'Sound Design',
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
      <ScrollCue />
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
              I’m a creative professional with experience spanning digital marketing, graphic design,
              photography, videography, and content creation.
            </p>
            <p>
              I combine creative production skills with an understanding of branding and audience
              engagement through corporate marketing, collegiate athletics, and independently growing
              @justsnowguy to more than 65,000 followers. I’m open to opportunities in the DC Metro,
              Cleveland/Akron, and Atlanta.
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
            B.A., Graphic and Media Design · Expected May 2027
            <br />
            3.8 GPA · 7× Dean’s List
          </p>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Skills</h2>
          <p className="max-w-3xl text-base leading-7 text-ink/65">{skills.join(' · ')}</p>
        </section>

        <section className="border-t border-ink/10 py-12">
          <h2 className="mb-6 text-xl font-normal text-ink">Leadership</h2>
          <div className="space-y-2 text-base leading-7 text-ink/65">
            <p>Men’s Volleyball Team Captain, Marymount University · 2025–2026 Season</p>
            <p>Assistant Volleyball Coach, The St. James · October 2026 — Present</p>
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
