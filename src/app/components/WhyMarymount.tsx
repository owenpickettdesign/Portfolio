import { ArrowLeft } from 'lucide-react';
import { ScrollCue } from './ScrollCue';

interface WhyMarymountDetailProps {
  onBack: () => void;
}

export function WhyMarymountDetail({ onBack }: WhyMarymountDetailProps) {
  return (
    <div className="min-h-screen bg-[#f7f6f3]">
      <ScrollCue />
      <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="space-y-4">
            <div>
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src="https://player.vimeo.com/video/1253137798?autopause=0&player_id=0&app_id=58479"
                  className="absolute inset-0 h-full w-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  title="The Beauty of Marymount"
                />
              </div>
              <p className="px-1 text-xs tracking-wide text-[#111110]/50">The Beauty of Marymount</p>
            </div>
            <div>
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src="https://player.vimeo.com/video/1253140897?autopause=0&player_id=0&app_id=58479"
                  className="absolute inset-0 h-full w-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  title="Snoopy at Marymount"
                />
              </div>
              <p className="px-1 text-xs tracking-wide text-[#111110]/50">Snoopy at Marymount</p>
            </div>
            <p className="px-1 text-xs tracking-wide text-[#111110]/50">Hidden Study Spots — Coming soon</p>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#111110]/40 transition-colors hover:text-[#111110]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Video
            </button>

            <div>
              <h1 className="font-display text-4xl font-normal leading-tight text-[#111110] sm:text-5xl">
                Why.Marymount
              </h1>
              <p className="mt-1.5 text-sm tracking-wide text-[#111110]/50">Student-Driven Digital Campaign · Fall 2026</p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">About</p>
              <p className="text-sm leading-relaxed text-[#111110]/60">
                Why.Marymount is a student-driven digital marketing campaign built around one question: why Marymount? Instead of institutional messaging, the campaign centers on the voices of current students, using short-form video, social media, and engagement prompts to showcase favorite places, hidden gems, and personal stories from campus. I developed the campaign&apos;s branding, strategy, and content, and produced its video series, which includes The Beauty of Marymount.
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">Details</p>
              <div className="space-y-2 text-sm">
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Role&nbsp;&nbsp;</span>Campaign Strategy, Branding, Video Production, Social Media
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Deliverables&nbsp;&nbsp;</span>Logo, brand guide, messaging guide, website, social media accounts, short-form video series
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Status&nbsp;&nbsp;</span>2 videos released, 3rd in production
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Context&nbsp;&nbsp;</span>University course project, Marymount University
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
