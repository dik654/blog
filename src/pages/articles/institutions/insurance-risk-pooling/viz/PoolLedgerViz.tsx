import PoolDots from "./PoolDots";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — 1,000명 × 10만 원 = 1억 원, 20명 × 300만 원 = 6천만 원, 차이 4천만 원(모두 가정).
 * 4천만 원 안의 운영비·조사비·미보고 지급 건은 글에 금액이 없어 칸을 나누지 않습니다.
 */
const SCATTER = Array.from({ length: 20 }, (_, k) => (k * 173 + 29) % 1000);
const X0 = 5;
const WIDTH = 350;
const PAID_W = WIDTH * 0.6;

const SCENES = [
  { label: "여럿이 조금씩 낸다", summary: "1,000명 × 10만 원 = 1억 원", note: "회색 칸 하나가 한 사람이다. 1천 명이 한 해에 10만 원씩 내면 막대 전체에 해당하는 1억 원이 모인다." },
  { label: "그해 사고를 당한 사람이 받는다", summary: "20명 × 300만 원 = 6천만 원", note: "큰 빨간 칸은 돈을 받는 20명이다. 1억 원 중 6천만 원을 지급한다. 20명은 설명을 위한 가정이다. 실제로 매년 정확히 20명이 사고를 당한다는 보장은 없다." },
  { label: "남은 돈이 모두 이익일까?", summary: "1억 − 6천만 = 4천만 원", note: "운영비와 사고 조사비가 들고 아직 보고되지 않은 사고에도 지급할 돈이 남아 있다. 사례에서 각각의 액수는 정하지 않아 점선 안을 더 나누지 않았다." },
] as const;

export default function PoolLedgerViz() {
  return (
    <SceneShell
      eyebrow="모으고 나눠 주기"
      title="천 명이 조금씩 내고 스무 명이 큰돈을 받는다"
      description="위쪽 칸은 가입자 1,000명을 나타낸다. 칸의 위치에 특별한 뜻은 없다. 아래 막대는 한 해에 모은 돈이며 너비는 금액에 비례한다. 숫자는 모두 가정이다."
      ariaLabel="1천 명이 낸 1억 원에서 20명에게 6천만 원을 지급하고 4천만 원의 차이가 남는 과정"
      scenes={SCENES}
      render={(scene) => (
        <svg viewBox="0 0 360 212" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[scene].label}: ${SCENES[scene].summary}`}>
          <PoolDots hot={scene === 0 ? [] : SCATTER} />
          {scene === 0 ? (
            <>
              <rect x={X0} y={152} width={WIDTH} height={32} rx={2} fill="#2563eb" />
              <text x={X0 + WIDTH / 2} y={173} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">모인 돈 1억 원</text>
            </>
          ) : (
            <>
              <rect x={X0} y={152} width={PAID_W} height={32} rx={2} fill="#dc2626" />
              <text x={X0 + PAID_W / 2} y={173} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">지급 6천만 원</text>
              <rect x={X0 + PAID_W + 0.5} y={152.5} width={WIDTH - PAID_W - 1} height={31} rx={2} fill="none" stroke="#d97706" strokeWidth={1} strokeDasharray={scene === 2 ? "4 3" : undefined} />
              <text x={X0 + PAID_W + (WIDTH - PAID_W) / 2} y={173} textAnchor="middle" fontSize={13} fontWeight={700} fill="#d97706">차이 4천만 원</text>
            </>
          )}
          {scene === 2 && <text x={X0 + WIDTH} y={204} textAnchor="end" fontSize={13} fontWeight={700} fill="#d97706">운영비·조사비·미보고 지급 건 처리 전</text>}
        </svg>
      )}
    />
  );
}
