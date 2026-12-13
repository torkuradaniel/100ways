import Image from "next/image";
import { getCategories, getIdeas } from "@/lib/ideas";
import { drops, site } from "@/lib/config";
import { IdeaList } from "@/components/idea-list";
import { NextDrop } from "@/components/next-drop";
import { PageFooter } from "@/components/page-footer";

export default function Home() {
  const ideas = getIdeas();

  return (
    <main className="notebook-desk">
      <div className="book">
        <a className="index-tab" href="#ideas">Index</a>
        <div className="spread">
          <section className="leaf cover-leaf" aria-labelledby="book-title">
            <div className="cover-imprint">
              <span className="field-stamp">Field notes</span>
              <span className="imprint-rule" />
              <span>Nigeria</span>
            </div>
            <h1 className="cover-title" id="book-title">
              <span className="sr-only">{site.name}</span>
              <Image src="/notebook-title.webp" alt="" width={1100} height={522} sizes="(max-width: 480px) 77vw, 370px" preload />
            </h1>
            <p className="cover-description">
              What you need to start,<br />and what you could make.
            </p>
            <div className="sketch-area">
              <Image src="/kiosk-sketch.webp" className="kiosk-sketch" width={770} height={528} sizes="(max-width: 480px) 60vw, 280px" alt="Ballpoint sketch of a neighbourhood provisions kiosk" />
              <a className="index-annotation" href="#ideas">
                <span>{ideas.length} ideas<br />&amp; counting</span>
                <svg viewBox="0 0 84 36" aria-hidden="true" fill="none">
                  <path d="M3 2c5 19 28 27 45 26 16 0 26-8 30-17m-13 7c6-1 9-4 14-9l2 13" />
                </svg>
              </a>
            </div>
            <div className="memo-area"><NextDrop size={drops.size} teaser={drops.teaser} /></div>
          </section>
          <div className="leaf index-leaf">
            <IdeaList ideas={ideas} categories={getCategories()} />
          </div>
        </div>
      </div>
      <PageFooter />
    </main>
  );
}
