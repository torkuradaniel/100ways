import Link from "next/link";
import { BallpointFilter } from "@/components/ballpoint-filter";
import { NotebookHeader } from "@/components/notebook-header";

export default function NotFound() {
  return (
    <>
    <BallpointFilter />
    <NotebookHeader />
    <div className="page">
      <h1 className="hand text-[52px] leading-[64px]">this page is blank…</h1>
      <p className="text-pencil">that idea hasn&apos;t been written yet.</p>
      <Link href="/" className="hand mt-8 inline-block text-[28px] text-redpen underline">← back to the ideas</Link>
    </div>
    </>
  );
}
