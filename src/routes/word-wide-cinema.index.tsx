import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, MoveUpRight, Star, Ticket, Volume2 } from "lucide-react";
import { cinemaHead, GameScreen } from "@/components/WordCinema";

export const Route = createFileRoute("/word-wide-cinema/")({
  staticData: { sitemap: true },
  head: () => cinemaHead("Word Wide Cinema — Film Word Search for iPhone & iPad", "Discover a world of film through Word Wide Cinema, a free word search with 25 levels, illustrated discoveries and film facts. Coming soon from Betterhalf Games.", "/word-wide-cinema"),
  component: CinemaLanding,
});

function CinemaLanding() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="grid items-center gap-12 py-14 md:grid-cols-[1.05fr_1fr] md:gap-16 md:py-20">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.23em] text-cinema-gold">Betterhalf Games presents</p>
          <h1 className="mt-6 text-5xl leading-[1.06] text-cinema-gold sm:text-7xl">Word Wide<br />Cinema</h1>
          <p className="mt-7 font-editorial text-2xl leading-snug sm:text-3xl">A world of film.<br />Hidden in plain sight.</p>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">A film word search for iPhone and iPad. Find the names, discover the stories, and take a journey through cinema—one puzzle at a time.</p>
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-border px-5 py-3 text-sm text-cinema-gold"><span>Free</span><span aria-hidden="true">·</span><span>Coming soon</span><span aria-hidden="true">·</span><span>iPhone & iPad</span></div>
          <p className="mt-4 text-sm text-muted-foreground">Not yet released. No download or public beta is available.</p>
          <a href="#how-to-play" className="mt-8 inline-flex items-center gap-3 border-b border-cinema-gold pb-2 text-cinema-gold">Explore the game <ArrowDown className="size-4" aria-hidden="true" /></a>
          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">From BetterHalf Labs Ltd. (Betterhalf Games)</p>
        </div>
        <figure className="mx-auto w-full max-w-[480px]">
          <GameScreen screen="puzzle" priority alt="Word Wide Cinema American Films Level 1: Matinee, showing the complete letter grid, eight film names to find, ticket counter and hint control." />
          <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.15em] text-muted-foreground">01 / The puzzle · Actual game screen</figcaption>
        </figure>
      </section>

      <section id="how-to-play" className="scroll-mt-28 border-t border-border py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div><p className="text-xs uppercase tracking-[0.2em] text-cinema-gold">The first scene</p><h2 className="mt-4 text-4xl text-cinema-gold sm:text-5xl">Follow the letters.<br />Find the film.</h2></div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground"><p>Trace from the first letter of a word to its last, or simply tap its two ends. Skip spaces and punctuation.</p><p>Diagonal words appear from the first level. Later puzzles add more directions. Finish a level to unlock the next one in that cinema.</p></div>
        </div>
        <div className="mt-12 border-y border-border py-7"><p className="font-editorial text-2xl text-foreground">25 levels. Five cinema traditions.</p><ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cinema-gold">{["American", "European", "Iranian", "Japanese", "Indian"].map(name => <li key={name}>{name} cinema</li>)}</ul></div>
      </section>

      <section className="grid items-center gap-12 border-t border-border py-16 md:grid-cols-2 md:gap-20 sm:py-20">
        <figure className="mx-auto w-full max-w-[420px]"><GameScreen screen="discovery" alt="Three film names highlighted in the puzzle, with an illustrated Annie Hall discovery card appearing below the grid." /><figcaption className="mt-4 text-center text-xs uppercase tracking-[0.15em] text-muted-foreground">02 / The discovery · Actual game screen</figcaption></figure>
        <div><p className="text-xs uppercase tracking-[0.2em] text-cinema-gold">Beyond the grid</p><h2 className="mt-4 text-4xl leading-tight text-cinema-gold sm:text-5xl">Every discovery<br />has a story.</h2><p className="mt-6 text-lg leading-relaxed text-muted-foreground">Uncover film names and illustrated discoveries as you play. Film facts bring a little more of the story into view—an invitation to explore the movies behind the words.</p><p className="mt-6 font-editorial text-2xl leading-relaxed text-foreground">For the films you know.<br />And the ones waiting to be found.</p></div>
      </section>

      <section className="grid items-center gap-12 border-t border-border py-16 md:grid-cols-2 md:gap-20 sm:py-20">
        <div><p className="text-xs uppercase tracking-[0.2em] text-cinema-gold">That’s a wrap</p><h2 className="mt-4 text-4xl text-cinema-gold sm:text-5xl">Make every<br />level count.</h2><div className="mt-8 space-y-7">{[
          { Icon: Star, title: "Aim for three stars", copy: "Clear a level without hints to earn three stars. Replay to improve your best time." },
          { Icon: Ticket, title: "Earn tickets, find a little help", copy: "Earn more tickets by replaying. Each hint costs five tickets." },
          { Icon: Volume2, title: "Set the atmosphere", copy: "Tap once to begin the music, then use the speaker button to mute or unmute." },
        ].map(({ Icon, title, copy }) => <div key={title} className="flex items-start gap-4"><Icon className="mt-1 size-5 shrink-0 text-cinema-gold" aria-hidden="true" /><div><h3 className="text-xl text-foreground">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{copy}</p></div></div>)}</div></div>
        <figure className="mx-auto w-full max-w-[420px]"><GameScreen screen="rewards" alt="Level-complete screen with three stars, ten earned tickets, the Opening Night reward and an illustrated film fact about Jaws." /><figcaption className="mt-4 text-center text-xs uppercase tracking-[0.15em] text-muted-foreground">03 / The rewards · Actual game screen</figcaption></figure>
      </section>

      <section className="border-t border-border py-16 sm:py-20"><div className="grid gap-10 md:grid-cols-2"><div><p className="text-xs uppercase tracking-[0.2em] text-cinema-gold">Your seat, your choice</p><h2 className="mt-4 text-4xl text-cinema-gold">Play as a guest.<br />Or keep your place.</h2></div><div className="text-lg leading-relaxed text-muted-foreground"><p>Guest play keeps your progress on your device. Optional sign-in uses email codes to merge completed levels and sync progress, so you can continue on another device.</p><p className="mt-5">No account is required to play as a guest. Account features need an internet connection.</p><div className="mt-7 flex flex-wrap gap-6 text-base text-cinema-gold"><Link to="/word-wide-cinema/support" className="inline-flex items-center gap-2 underline underline-offset-4">Read the game guide <MoveUpRight className="size-4" aria-hidden="true" /></Link><Link to="/word-wide-cinema/privacy" className="underline underline-offset-4">How your data is handled</Link></div></div></div></section>
    </div>
  );
}