import LaneStrip from "./LaneStrip";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #warp-runtime — 짝수 번호만 덧셈을 하면 홀수 레인은 그 명령에 참여하지 않는다.
 * block 64 threads = 32×2 → warp 2개. thread 37 = 32 + 5 → 두 번째 warp의 lane 5.
 */
const BLUE = "#2563eb";
const AMBER = "#d97706";

const SCENES = [
  { label: "레인별 값과 주소", summary: "명령 하나와 레인 32개", note: "같은 명령을 실행해도 레인마다 값과 주소가 따로 있다. 칠한 칸이 이 명령에 참여하는 레인이다." },
  { label: "짝수만 덧셈", summary: "참여 16 · 불참 16", note: "짝수만 덧셈을 한다면 홀수 레인은 참여하지 않는다. 빈칸의 레인도 자기 조건에 맞게 동작했다." },
  { label: "갈라진 두 경로", summary: "경로마다 한 줄", note: "홀수 쪽에 다른 일이 있다면 두 경로를 따로 실행하는 비용이 생길 수 있다. 조건대로 실행하면 두 경로 모두 정답을 낼 수 있다." },
  { label: "37번의 자리", summary: "37 = 32 + 5 → 5번 레인", note: "스레드 64개짜리 블록은 워프 두 개로 나뉜다. 스레드 37은 앞선 32개를 지나 두 번째 워프의 5번 레인에 있다. 블록 안에서 한 줄로 센 번호를 쓴다." },
] as const;

function Row({ title, colorOf, ring }: { title: string; colorOf: (lane: number) => string | null; ring?: number | null }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold">{title}</p>
      <LaneStrip colorOf={colorOf} ring={ring ?? null} />
    </div>
  );
}

export default function LaneMaskViz() {
  return (
    <SceneShell
      eyebrow="조건에 따른 레인의 참여"
      title="같은 워프에서도 일부 레인만 명령을 실행할 수 있다"
      description="한 줄에 한 워프의 레인 32개가 있다. 맨 왼쪽이 0번 레인이다. 명령에 참여하는 레인은 색을 칠하고 나머지는 비워 뒀다."
      ariaLabel="명령에 참여하는 레인과 스레드 37의 위치"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <div className="space-y-3">
              <Row title="첫 번째 워프 · 스레드 0–31" colorOf={() => "#94a3b8"} />
              <Row title="두 번째 워프 · 스레드 32–63" colorOf={(lane) => (lane === 5 ? "#dc2626" : BLUE)} ring={5} />
              <p className="text-xs font-semibold text-red-700 dark:text-red-400">빨간 칸은 스레드 37이 있는 두 번째 워프의 5번 레인이다. 이 장면의 색은 위치만 표시한다.</p>
            </div>
          );
        }
        return (
          <div className="space-y-3">
            <Row title={active === 0 ? "한 워프 · 한 명령" : "덧셈 명령 · 짝수 레인"} colorOf={(lane) => (active === 0 || lane % 2 === 0 ? BLUE : null)} />
            {active === 2 ? <Row title="다른 경로의 명령 · 홀수 레인 (가정)" colorOf={(lane) => (lane % 2 === 1 ? AMBER : null)} /> : <div className="invisible"><Row title="자리" colorOf={() => null} /></div>}
            <p className="text-xs leading-6 text-muted-foreground">{active === 0 ? "0~31번 레인이 같은 명령을 실행한다" : active === 1 ? "0, 2, 4 … 30번만 더한다" : "두 명령을 각각 한 줄에 그렸다"}</p>
          </div>
        );
      }}
    />
  );
}
