import { Arrow, Box } from "./FlowParts";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #names — 재원 조달·위험 풀·구매와 본인부담, 그리고 기관 배치의 두 경우.
 * 여러 기관 장면의 '세 기관'은 나누는 경우를 하나 그린 것이다(가정).
 */
const FN = "#2563eb";
const PATIENT = "#d97706";
const ORG = "#7c3aed";

const SCENES = [
  { label: "재원 조달", summary: "돈을 모으는 일", on: [0], org: 0, note: "보험료와 세금 등으로 돈을 모으는 일이다. B절 그림에서 건강할 때 돈을 미리 내는 단계다." },
  { label: "위험 풀 형성", summary: "모은 돈을 함께 관리", on: [1], org: 0, note: "여러 사람이 낸 돈을 함께 관리해 아픈 사람의 부담을 나눈다. 2절 그림에서 비용을 함께 나눈 사람들이 하나의 풀을 이룬다." },
  { label: "구매", summary: "무엇을 얼마에 지불할지", on: [2], org: 0, note: "의료기관의 어떤 서비스에 얼마를 지급할지 결정한다. 여기서 구매는 의료 서비스의 값을 정하고 치르는 일이다." },
  { label: "환자 본인부담은 따로 본다", summary: "2만 원 ≠ 총지급 10만 원", on: [3], org: 0, note: "환자가 창구에서 직접 내는 금액이다. 이 사례에서는 2만 원이다. 제도 전체 비용을 셀 때는 이 몫과 총지급액 10만 원을 구분해야 한다." },
  { label: "한 기관이 함께 맡는 경우", summary: "세 기능 · 기관 하나", on: [0, 1, 2], org: 1, note: "한 기관이 세 가지 기능을 모두 맡을 수 있다." },
  { label: "여러 기관이 나누는 경우", summary: "세 기능 · 기관 여럿", on: [0, 1, 2], org: 3, note: "여러 기관이 나누어 맡을 수도 있다. 그림에서는 세 기관으로 나눴다고 가정했다. 어느 쪽이든 세 가지 기능은 같다." },
] as const;

const ITEMS = [
  { x: 8, title: "재원 조달" },
  { x: 106, title: "위험 풀" },
  { x: 204, title: "구매" },
] as const;

export default function ThreeFunctionsViz() {
  return (
    <SceneShell
      eyebrow="세 기능"
      title="돈이 병원에 이르기까지 의료 재정이 하는 세 가지 일"
      description="앞서 본 경로에 각 기능의 이름을 붙였다. 점선 테두리는 그 일을 맡은 기관을 나타낸다."
      ariaLabel="재원 조달, 위험 풀, 구매 세 기능과 본인부담, 한 기관 또는 여러 기관이 맡는 경우"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const lit: readonly number[] = scene.on;
        return (
          <svg viewBox="0 0 360 172" className="mx-auto h-auto w-full max-w-[560px] text-foreground" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {scene.org === 1 && (
              <g>
                <rect x={2} y={14} width={292} height={64} rx={8} fill="none" stroke={ORG} strokeWidth={1} strokeDasharray="4 3" />
                <text x={8} y={10} fontSize={11} fontWeight={700} fill={ORG}>기관 하나</text>
              </g>
            )}
            {scene.org === 3 && ITEMS.map((item, index) => (
              <g key={item.x}>
                <rect x={item.x - 5} y={14} width={94} height={64} rx={8} fill="none" stroke={ORG} strokeWidth={1} strokeDasharray="4 3" />
                <text x={item.x - 1} y={10} fontSize={11} fontWeight={700} fill={ORG}>기관 {index + 1}</text>
              </g>
            ))}
            {ITEMS.map((item, index) => (
              <Box key={item.x} x={item.x} y={24} w={84} h={44} title={item.title} color={FN} on={lit.includes(index)} />
            ))}
            <Arrow x1={92} y1={46} x2={104} y2={46} color={FN} on={lit.includes(0) && lit.includes(1)} />
            <Arrow x1={190} y1={46} x2={202} y2={46} color={FN} on={lit.includes(1) && lit.includes(2)} />
            <Box x={306} y={24} w={50} h={124} title="병원" on={active === 2 || active === 3} />
            <Arrow x1={288} y1={46} x2={304} y2={46} color={FN} on={lit.includes(2)} />
            <Box x={8} y={112} w={84} h={36} title="환자" color={PATIENT} on={active === 3} />
            <Arrow x1={94} y1={130} x2={304} y2={130} color={PATIENT} on={active === 3} />
            <text x={198} y={123} textAnchor="middle" fontSize={11} fill="currentColor" opacity={active === 3 ? 1 : 0.5}>본인부담 (창구)</text>
          </svg>
        );
      }}
    />
  );
}
