export function Blog() {
  return (
    <main className="min-h-[calc(100vh-5rem)] px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40">
      <div className="mx-auto w-full max-w-[1200px] border-t border-ink/10 pt-5">
        <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">COMM-315 Blog</p>
        <h1 className="mt-10 font-display text-5xl font-normal text-ink sm:text-6xl">
          Marymount Men&apos;s Volleyball
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-ink/65">
          This website serves as the home of my digital media campaign covering the Marymount Men&apos;s
          Volleyball team. As the program enters a new conference and pursues a national tournament
          appearance, I will be documenting the season through photography, video, and social media
          content that brings fans closer to the team.
        </p>

        <article className="mt-16 max-w-3xl border-t border-ink/10 pt-8">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">Blog Entry #1</p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
            Fall Tournament Invitational Preview
          </h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-ink/65">
            <p>
              The Marymount Men&apos;s Volleyball team is set to open its fall competition schedule this
              weekend as the Saints travel to Randolph-Macon for the Fall Tournament Invitational. The
              event will provide an early test for a squad with high expectations entering its first
              season in a new conference.
            </p>
            <p>
              Throughout the tournament, Marymount will face strong competition from Randolph-Macon,
              Southern Virginia, Messiah, and VCU. Each matchup presents an opportunity for the Saints to
              measure themselves against talented programs while continuing to build chemistry and
              momentum for the season ahead.
            </p>
            <p>
              With a mix of returning talent, motivated newcomers, and growing excitement surrounding the
              program, this weekend offers a first glimpse of what the team is capable of accomplishing.
              As the Saints pursue their goals this season, every point, set, and match becomes another
              step in the journey.
            </p>
            <p>
              Follow along throughout the year as we bring you behind the scenes through photography,
              video content, player features, and match coverage documenting Marymount Men&apos;s
              Volleyball&apos;s pursuit of conference success and a potential national tournament run.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
