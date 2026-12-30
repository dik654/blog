import { useId, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface VizFrameProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  note?: ReactNode;
  className?: string;
  canvasClassName?: string;
  documentFlow?: boolean;
}

// 높이를 조건으로 쓰면 모바일 주소 표시줄이 접힐 때마다 읽던 문단이 밀린다.
const mobileScreen = "(width < 40rem), (40rem <= width < 64rem) and (orientation: landscape)";

function subscribeScreen(notify: () => void) {
  const media = window.matchMedia(mobileScreen);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

const isMobile = () => window.matchMedia(mobileScreen).matches;
const serverScreen = () => false;

/** 좁은 화면에서도 제목 아래에 그림과 조작부가 남도록 긴 설명과 주석을 그림 밑에 둔다. */
export default function VizFrame({
  eyebrow = "개념 지도",
  title,
  description,
  children,
  note,
  className,
  canvasClassName,
  documentFlow = false,
}: VizFrameProps) {
  const narrow = useSyncExternalStore(subscribeScreen, isMobile, serverScreen);
  const detailsId = useId();
  const below = narrow && Boolean(description || note);
  const summary = description && (
    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
  );
  const footnote = note && (
    <div className="mt-4 border-l border-border pl-4 text-xs leading-5 text-muted-foreground">{note}</div>
  );

  return (
    <>
      <figure
        data-viz="modern"
        data-viz-name={title}
        data-viz-mobile-frame={narrow || undefined}
        data-viz-document-flow={documentFlow || undefined}
        aria-describedby={below ? detailsId : undefined}
        className={cn("not-prose my-12 min-w-0", narrow && "mt-6", below && "mb-3", className)}
      >
        <figcaption className={narrow ? "mb-3 px-1" : "mb-5 px-1"}>
          <p className="text-xs font-bold text-primary">{eyebrow}</p>
          <h3 data-toc-ignore className={cn("font-bold text-foreground", narrow ? "mt-1 text-base leading-6" : "mt-2 text-lg leading-7")}>
            {title}
          </h3>
          {!below && summary}
        </figcaption>
        <div
          data-viz-canvas
          className={cn(
            "min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15",
            narrow ? "p-3" : "p-5 sm:p-7",
            canvasClassName,
          )}
        >
          {children}
        </div>
        {!below && footnote}
      </figure>
      {below && (
        <div id={detailsId} data-viz-details className="not-prose mb-8 min-w-0">
          {summary}
          {footnote}
        </div>
      )}
    </>
  );
}
