import { BallpointFilter } from "@/components/ballpoint-filter";
import { NotebookHeader } from "@/components/notebook-header";
import { PaperSwitch } from "@/components/paper-switch";
import { StyleSwitch } from "@/components/style-switch";
import { paper } from "@/lib/config";

// The playful style: a handwritten notebook. Home and idea pages share the
// desk header, the style and paper switches, and the ballpoint ink filter.
export default function NotebookLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BallpointFilter />
      <NotebookHeader />
      <div className="desk-bar">
        <StyleSwitch current="playful" />
        <PaperSwitch initial={paper} />
      </div>
      {children}
    </>
  );
}
