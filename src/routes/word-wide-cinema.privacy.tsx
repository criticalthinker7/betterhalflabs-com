import { createFileRoute } from "@tanstack/react-router";
import { cinemaHead, CinemaDocument } from "@/components/WordCinema";

export const Route = createFileRoute("/word-wide-cinema/privacy")({
  staticData: { sitemap: true },
  head: () => cinemaHead("Privacy Policy | Word Wide Cinema", "Word Wide Cinema privacy: guest play, optional email accounts, saved progress, retention, deletion and privacy requests. Operated by BetterHalf Labs Ltd.", "/word-wide-cinema/privacy"),
  component: Privacy,
});

function Privacy() {
  return <CinemaDocument title="Privacy Policy" intro={<>Word Wide Cinema is operated by BetterHalf Labs Ltd. under Betterhalf Games. You can play Word Wide Cinema as a guest without creating an account. We do not display ads in the game, sell personal data or track people across apps.</>}>
    <p>The game is coming soon and is not yet released. The game terms below describe its upcoming release; the website information applies to these pages.</p>
    <h2>Guest play</h2><p>Your device stores your completed levels, best times, stars, tickets and music preference. A temporary session value selects the puzzles for your visit. Guest scores stay on the device unless you sign in. Deleting the app removes its local data.</p>
    <h2>Optional accounts</h2><p>When you request a sign-in code, we use your email address to authenticate you. Supabase provides authentication and storage. Our email provider processes your address to deliver your code. These providers may process IP addresses, timestamps and service logs for delivery, abuse prevention and security.</p>
    <p>When you sign in, we combine your guest results with saved progress. We store your account identifier, level results, stars, best times, tickets and update time so you can continue on another device. A session is kept locally to keep you signed in. The game uses your information to operate these features.</p>
    <h2>Retention and deletion</h2><p>We retain your account and saved progress while you keep the account. To permanently delete them, open the account icon, choose Delete account and confirm. Sign-out and uninstalling alone leave your online account in place. Limited security records and backups may remain until their retention periods end or as required by law.</p>
    <h2>Help and privacy requests</h2><p>For help accessing, correcting or deleting your data, contact <a href="mailto:contact@betterhalflabs.com">contact@betterhalflabs.com</a>. We may need to verify your identity. Do not email us passwords or sign-in codes.</p>
    <h2>This website</h2><p>These information pages do not provide game sign-in or collect game progress. If you email us for help, we receive the email address and information you choose to send and use them to respond to your request.</p>
    <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you. The website’s existing Lovable analytics also records where visitors came from, their country, browser, operating system and device type. It uses no cookies, stores nothing on your device, doesn’t keep IP addresses and doesn’t identify visitors. Detailed data is kept for 90 days and daily summaries for a year.</p>
    <p>Lovable collects this data for us. <a href="https://lovable.dev/privacy">Lovable’s privacy policy</a> explains how it handles it.</p>
    <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
  </CinemaDocument>;
}