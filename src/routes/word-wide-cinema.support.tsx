import { createFileRoute } from "@tanstack/react-router";
import { cinemaHead, CinemaDocument } from "@/components/WordCinema";

export const Route = createFileRoute("/word-wide-cinema/support")({
  staticData: { sitemap: true },
  head: () => cinemaHead("Game Support | Word Wide Cinema", "Help with Word Wide Cinema: finding words, levels, tickets, saved progress, email sign-in codes, music and account deletion. Contact Betterhalf Games.", "/word-wide-cinema/support"),
  component: Support,
});

function Support() {
  return <CinemaDocument title="Game Support" intro={<>Need help with Word Wide Cinema on iPhone or iPad? Email Betterhalf Games, operated by BetterHalf Labs Ltd., at <a href="mailto:contact@betterhalflabs.com">contact@betterhalflabs.com</a>. Include your device model, iOS version, cinema, level and what happened. Never include passwords or sign-in codes.</>}>
    <p>Word Wide Cinema is coming soon and is not yet released. This guide describes the game’s features for its upcoming release.</p>
    <h2>How do I find a word?</h2><p>Drag from the first letter to the last or tap the two ends. Skip spaces and punctuation. Diagonal words appear from the first level, and later puzzles add more directions.</p>
    <h2>How do I unlock levels?</h2><p>Finish the previous level in the same cinema. A hint costs five tickets. Replay a level to earn more tickets or improve your best time. A clear without hints earns three stars.</p>
    <h2>How do I save my game?</h2><p>Guest progress stays on one device. Sign in with your email to merge completed levels and save them online. Use the same email on your other device. A new session can change the film selection. Finish the level before closing the game.</p>
    <h2>Where is my sign-in code?</h2><p>Check the address you entered and your spam folder. Wait a minute before requesting another code and use the most recent one. An internet connection is required for account features.</p>
    <h2>How do I control the music?</h2><p>Tap once to begin, then use the speaker button at the top. Check your device volume, audio output and Silent Mode if the music is quiet.</p>
    <h2>How do I delete my account?</h2><p>Open the account icon while signed in, choose Delete account and confirm. This permanently removes your account and its saved game. Contact us if you need help.</p>
  </CinemaDocument>;
}