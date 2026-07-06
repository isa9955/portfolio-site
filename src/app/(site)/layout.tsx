import SmoothScroll from "@/components/SmoothScroll";
import ProgressBar from "@/components/ProgressBar";
import Nav from "@/components/Nav";

/* Portfolio shell: smooth scrolling, progress bar, and the pill nav.
   Kept out of the root layout so /studio renders without them. */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <ProgressBar />
      <Nav />
      {children}
    </SmoothScroll>
  );
}
