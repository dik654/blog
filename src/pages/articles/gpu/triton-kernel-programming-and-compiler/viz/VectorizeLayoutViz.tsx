import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #compiler-pipeline — 한 thread에 연속 원소를 배정하고 정렬·16 배수가 보장되면 load가
 * 128-bit 명령 하나로 합쳐지고, thread들의 연속 주소로 coalescing도 얻습니다. Stride면 사라집니다.
 * fp32(128-bit = 원소 4개)와 thread당 4원소, stride 2는 그림을 위한 가정입니다.
 */
interface LayoutScene extends ShellScene {
  mode: "lanes" | "merged" | "coalesced" | "stride";
  loads: string;
}

const SCENES: readonly LayoutScene[] = [
  { label: "연속한 원소 배정", summary: "스레드 0 · 원소 0~3", note: "스레드 하나에 이어진 원소 여러 개를 배정했다. 여기서는 원소마다 읽기 하나씩을 그렸다.", mode: "lanes", loads: "읽기 4번" },
  { label: "128비트 한 번에 읽기", summary: "읽기 4번 → 1번", note: "주소가 잘 정렬돼 있고 길이가 16의 배수라는 등의 조건이 맞으면 LLVM으로 변환할 때 128비트 읽기 하나로 합칠 수 있다.", mode: "merged", loads: "128비트 읽기 1번" },
  { label: "이웃 스레드도 연속 배정", summary: "메모리 접근도 묶는다", note: "한 워프의 여러 스레드에 연속한 주소를 주면 이웃한 요청을 묶어 한꺼번에 처리할 수 있다.", mode: "coalesced", loads: "스레드 네 개의 연속 구간" },
  { label: "보폭이 클 때", summary: "벡터화가 사라짐", note: "주소가 서로 떨어지면 연속한 값으로 묶기 어렵다. 실행 속도가 몇 배나 느려져도 컴파일은 성공할 수 있다.", mode: "stride", loads: "읽기 4번 · 컴파일 성공" },
];

const CELLS = 16;
const CELL = 19;
const X0 = 10;
const MEM_Y = 26;
const THREAD_Y = 104;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const SLATE = "#64748b";
const THREAD_COLORS = [BLUE, AMBER, "#16a34a", "#db2777"];

const cx = (index: number) => X0 + index * CELL + (CELL - 1) / 2;

function ownerOf(mode: LayoutScene["mode"], index: number) {
  if (mode === "stride") return index < 8 && index % 2 === 0 ? 0 : -1;
  if (mode === "coalesced") return Math.floor(index / 4);
  return index < 4 ? 0 : -1;
}

export default function VectorizeLayoutViz() {
  return (
    <SceneShell
      eyebrow="연속 배정의 효과"
      title="한 스레드가 연속한 값을 맡으면 여러 번의 읽기를 묶을 수 있다"
      description="위는 메모리 원소이고 아래 막대는 한 스레드의 읽기다. 여기서는 FP32를 써서 128비트에 값 네 개가 들어간다."
      note="스레드마다 원소 네 개를 맡고 띄엄띄엄 읽는 예의 보폭은 2다."
      ariaLabel="이어진 주소와 떨어진 주소에서 읽기 명령을 묶을 수 있는지 비교"
      scenes={SCENES}
      render={(active) => {
        const { mode, loads } = SCENES[active];
        const threadStarts = mode === "coalesced" ? [0, 4, 8, 12] : [0];
        return (
          <svg viewBox="0 0 324 170" className="mx-auto block w-full max-w-[520px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={16} fontSize={12} fill="currentColor">메모리 위치</text>
            {Array.from({ length: CELLS }, (_, index) => {
              const owner = ownerOf(mode, index);
              const color = owner >= 0 ? THREAD_COLORS[owner] : SLATE;
              return (
                <g key={index}>
                  <rect x={X0 + index * CELL} y={MEM_Y} width={CELL - 1} height={26} rx={2} fill={color} fillOpacity={owner >= 0 ? 0.3 : 0.07} stroke={color} strokeWidth={1} />
                  <text x={cx(index)} y={MEM_Y + 17} textAnchor="middle" fontSize={10} fill="currentColor">{index}</text>
                </g>
              );
            })}
            {(mode === "lanes" || mode === "stride") &&
              [0, 1, 2, 3].map((lane) => {
                const at = mode === "stride" ? lane * 2 : lane;
                return <line key={lane} x1={cx(at)} y1={MEM_Y + 26} x2={cx(lane) + 1} y2={THREAD_Y} stroke={BLUE} strokeWidth={1} />;
              })}
            {(mode === "merged" || mode === "coalesced") &&
              threadStarts.map((start, index) => (
                <line key={start} x1={cx(start) + 1.5 * CELL} y1={MEM_Y + 26} x2={cx(start) + 1.5 * CELL} y2={THREAD_Y} stroke={THREAD_COLORS[index]} strokeWidth={1.25} />
              ))}
            {threadStarts.map((start, index) => (
              <g key={start}>
                <rect x={X0 + start * CELL} y={THREAD_Y} width={4 * CELL - 1} height={24} rx={2} fill={THREAD_COLORS[index]} fillOpacity={0.3} stroke={THREAD_COLORS[index]} strokeWidth={1} />
                <text x={X0 + start * CELL + 2 * CELL} y={THREAD_Y + 16} textAnchor="middle" fontSize={11} fill="currentColor">thread {index}</text>
              </g>
            ))}
            <text x={162} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{loads}</text>
          </svg>
        );
      }}
    />
  );
}
