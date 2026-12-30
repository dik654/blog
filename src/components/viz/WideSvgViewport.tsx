import type { ReactNode } from "react";

interface WideSvgViewportProps {
  children: ReactNode;
  compact: ReactNode;
}

/** 그림 칸의 너비에 따라 같은 장면의 배치를 바꾼다. 장면 번호와 재생 상태는 부모가 관리한다. */
export default function WideSvgViewport({ children, compact }: WideSvgViewportProps) {
  return (
    <div className="mt-4 min-w-0" data-viz-responsive="">
      <div data-viz-compact="" className="mx-auto w-full max-w-[24rem] text-[13px] leading-5">
        {compact}
      </div>
      <div data-viz-wide="">{children}</div>
    </div>
  );
}
