import StepViz from "@/components/ui/step-viz";

const C = {
  blue: "#2563eb",
  teal: "#0f766e",
  amber: "#d97706",
  red: "#dc2626",
  violet: "#7c3aed",
  ink: "#334155",
  muted: "#64748b",
  line: "#cbd5e1",
};

const TRAFFIC_STEPS = [
  {
    label: "32MiB의 FP16 배열에 세 연산을 적용한다",
    body: "크기를 조정한 뒤 GELU를 적용하고 범위를 제한한다. 같은 원소 하나씩만 보므로 두 번째 입력을 읽는 비용은 없다.",
  },
  {
    label: "커널마다 32MiB를 읽고 같은 양을 쓴다",
    body: "한 커널이 64MiB씩 세 커널에서 192MiB를 요청한다. 중간 배열 두 개를 HBM에 쓴다.",
  },
  {
    label: "합치면 처음 읽을 때와 끝에 쓸 때만 HBM에 접근한다",
    body: "같은 스레드가 레지스터로 중간값을 넘긴다. 입력과 출력에 32MiB씩 64MiB를 요청한다.",
  },
  {
    label: "192MiB에서 64MiB를 빼면 128MiB가 줄어든다",
    body: "여기서는 요청량만 셌다. 실제 DRAM 전송량과 걸린 시간은 캐시와 쓰기 정책, 컴파일 결과에 따라 달라져서 따로 잰다.",
  },
  {
    label: "같은 답을 내면서 전체 시간도 줄어들었을까",
    body: "스레드당 레지스터와 스필, SM에 머무는 워프 수를 확인한다. 전체 시간의 중앙값과 p95까지 비교한 뒤 효과를 내는 최소 범위를 고른다.",
  },
] as const;

function TrafficDesktop({ step }: { step: number }) {
  const separate = step === 1;
  const fused = step >= 2;
  return (
    <svg className="!hidden sm:!block" viewBox="0 0 700 300" role="img" aria-label="32MiB 배열에서 세 커널과 한 커널이 요청하는 데이터양">
      <rect x="40" y="40" width="620" height="206" rx="14" fill="#f8fafc" stroke={C.line} />
      <text x="70" y="70" fontSize="13" fontWeight="700" fill={C.ink}>FP16 입력 32MiB</text>
      {!fused ? (
        <>
          {["scale", "GELU", "clamp"].map((label, index) => {
            const x = 82 + index * 190;
            return <g key={label} opacity={step === 0 && index > 0 ? 0.45 : 1}>
              <rect x={x} y="104" width="132" height="66" rx="10" fill={separate ? `${C.blue}10` : "#ffffff"} stroke={separate ? C.blue : C.line} />
              <text x={x + 66} y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>{label}</text>
              <text x={x + 66} y="151" textAnchor="middle" fontSize="13" fill={C.muted}>읽기 32 · 쓰기 32</text>
              {index < 2 && <><line x1={x + 132} y1="137" x2={x + 190} y2="137" stroke={C.blue} /><circle cx={x + 190} cy="137" r="2.5" fill={C.blue} /></>}
            </g>;
          })}
          <text x="350" y="213" textAnchor="middle" fontSize="12" fontWeight="700" fill={separate ? C.red : C.muted}>{separate ? "3 × 64MiB = 192MiB 요청" : "같은 원소를 세 번 변환"}</text>
        </>
      ) : (
        <>
          <rect x="104" y="100" width="492" height="78" rx="12" fill={`${C.teal}10`} stroke={C.teal} />
          <text x="350" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal}>커널 한 개</text>
          <text x="350" y="151" textAnchor="middle" fontSize="13" fill={C.ink}>읽기 → 크기 조정 → GELU → 범위 제한 → 쓰기</text>
          <text x="350" y="211" textAnchor="middle" fontSize="12" fontWeight="700" fill={step === 3 ? C.blue : C.teal}>{step === 3 ? "192 − 64 = 128MiB 절약" : step === 4 ? "전송량 → 자원 사용량 → 같은 답의 실행 시간" : "32 + 32 = 64MiB 요청"}</text>
        </>
      )}
      <text x="350" y="272" textAnchor="middle" fontSize="13" fill={C.muted}>실제 HBM 전송량과 실행 시간은 따로 잰다</text>
    </svg>
  );
}

function TrafficMobile({ step }: { step: number }) {
  const rows = step === 0
    ? [["입력", "32 MiB FP16"], ["연산", "scale → GELU → clamp"], ["출력", "32 MiB FP16"]]
    : step === 1
      ? [["scale", "64 MiB"], ["GELU", "+64 MiB"], ["clamp", "+64 MiB"], ["합계", "192 MiB"]]
      : step === 2
        ? [["읽기", "32 MiB"], ["레지스터", "세 연산"], ["쓰기", "32 MiB"], ["합계", "64 MiB"]]
        : step === 3
          ? [["분리", "192 MiB"], ["융합", "64 MiB"], ["차이", "128 MiB"], ["기준", "요청량"]]
          : [["정확도", "같은 결과"], ["전송량", "DRAM 실측"], ["자원", "레지스터와 스필"], ["적용", "중앙값과 p95"]];
  return (
    <svg className="block sm:!hidden" viewBox="0 0 300 350" role="img" aria-label="배열 32MiB를 세 번 처리할 때의 요청량">
      {rows.map(([a, b], index) => {
        const y = 18 + index * (rows.length === 3 ? 92 : 76);
        const active = index === rows.length - 1;
        return <g key={`${a}-${index}`}>
          <rect x="36" y={y} width="228" height="56" rx="10" fill={active ? `${C.teal}10` : "#f8fafc"} stroke={active ? C.teal : C.line} />
          <text x="58" y={y + 21} fontSize="13" fontWeight="700" fill={active ? C.teal : C.ink}>{a}</text>
          <text x="244" y={y + 40} textAnchor="end" fontSize="13" fontWeight="700" fill={active ? C.teal : C.muted}>{b}</text>
          {index < rows.length - 1 && <><line x1="48" y1={y + 56} x2="48" y2={y + (rows.length === 3 ? 92 : 76)} stroke={C.blue} /><circle cx="48" cy={y + (rows.length === 3 ? 92 : 76)} r="2.2" fill={C.blue} /></>}
        </g>;
      })}
    </svg>
  );
}

export function FusionTrafficViz() {
  return <StepViz steps={TRAFFIC_STEPS}>{step => <><TrafficMobile step={step} /><TrafficDesktop step={step} /></>}</StepViz>;
}

const SHAPE_STEPS = [
  { label: "수직 융합은 이어지는 계산 사이의 왕복을 없앤다", body: "32MiB 배열에서 원소마다 세 번 계산할 때 요청량이 192MiB에서 64MiB로 줄어든다." },
  { label: "수평 융합은 서로 독립인 일을 나란히 묶는다", body: "호출 횟수를 줄이고 SM의 빈자리를 더 쓸 수 있다. 읽고 쓰는 양은 그대로일 수 있다." },
  { label: "에필로그 융합은 누산값을 저장하기 전에 후처리한다", body: "행렬곱 출력을 HBM에 썼다가 다시 읽는 일을 피할 수 있다." },
  { label: "다른 블록의 결과가 필요하면 값을 모아야 한다", body: "행 전체를 더하거나 여러 블록을 동기화하려면 공유 메모리나 별도 커널, 블록끼리 협력하는 장치가 필요할 수 있다." },
] as const;

const SHAPES = [
  ["수직 융합", "A → B → C", "중간값 전송 감소", C.blue],
  ["수평 융합", "A ∥ B ∥ C", "호출 감소와 SM 활용", C.amber],
  ["에필로그", "누산값 → 편향", "출력 왕복 감소", C.teal],
  ["블록 간 의존", "0번과 1번 블록", "동기화 확인", C.red],
] as const;

function ShapeDesktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 280" role="img" aria-label="수직 융합과 수평 융합, 에필로그 융합의 차이와 한계">
    {SHAPES.map(([name, flow, result, color], index) => {
      const x = 28 + index * 169;
      return <g key={name} opacity={index > step ? 0.42 : 1}>
        <rect x={x} y="64" width="145" height="126" rx="12" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} />
        <text x={x + 72.5} y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{name}</text>
        <text x={x + 72.5} y="129" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>{flow}</text>
        <text x={x + 72.5} y="162" textAnchor="middle" fontSize="13" fill={C.muted}>{result}</text>
        {index < SHAPES.length - 1 && <><line x1={x + 145} y1="127" x2={x + 169} y2="127" stroke={color} /><circle cx={x + 169} cy="127" r="2.2" fill={color} /></>}
      </g>;
    })}
    <text x="350" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill={SHAPES[step][3]}>연산을 묶을 때 어떤 비용이 줄었는지 확인한다</text>
  </svg>;
}

function ShapeMobile({ step }: { step: number }) {
  const [name, flow, result, color] = SHAPES[step];
  return <svg className="block sm:!hidden" viewBox="0 0 300 310" role="img" aria-label="계산 사이의 의존 관계에 따라 달라지는 융합의 효과">
    <rect x="38" y="34" width="224" height="62" rx="10" fill={`${color}10`} stroke={color} />
    <text x="150" y="61" textAnchor="middle" fontSize="13" fontWeight="700" fill={color}>{name}</text>
    <text x="150" y="82" textAnchor="middle" fontSize="13" fill={C.muted}>어떤 관계를 묶나</text>
    <line x1="150" y1="96" x2="150" y2="127" stroke={color} /><circle cx="150" cy="127" r="2.3" fill={color} />
    <rect x="38" y="127" width="224" height="58" rx="10" fill="#f8fafc" stroke={C.line} />
    <text x="150" y="162" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>{flow}</text>
    <line x1="150" y1="185" x2="150" y2="216" stroke={color} /><circle cx="150" cy="216" r="2.3" fill={color} />
    <rect x="38" y="216" width="224" height="58" rx="10" fill={`${color}0d`} stroke={color} />
    <text x="150" y="251" textAnchor="middle" fontSize="13" fontWeight="700" fill={color}>{result}</text>
  </svg>;
}

export function FusionShapeViz() {
  return <StepViz steps={SHAPE_STEPS}>{step => <><ShapeMobile step={step} /><ShapeDesktop step={step} /></>}</StepViz>;
}

const RESOURCE_STEPS = [
  { label: "요청량은 최대 128MiB 줄어든다", body: "이 예의 입력과 출력을 기준으로 센 양이다. 실제 전송량과 캐시 효과는 측정해서 확인한다." },
  { label: "스레드마다 레지스터 32개를 쓰면 블록 8개까지 들어간다", body: "SM에 레지스터 65,536개와 블록에 스레드 256개를 가정한다. 65,536 ÷ (32 × 256) = 8이다." },
  { label: "72개씩 쓰면 블록 3개까지 들어간다", body: "65,536 ÷ (72 × 256)의 몫은 3이다. 자원 배정 단위와 워프 수, 공유 메모리 제한은 생략했다. 실제 점유율은 따로 확인한다." },
  { label: "전송 시간을 아낀 만큼 다른 곳에서 더 쓰는지 살핀다", body: "스필이 없어도 실행할 준비가 된 워프가 줄면 대기를 메우기 어렵다. 컴파일한 코드와 프로파일러 측정값, 전체 실행 시간을 함께 본다." },
] as const;

function ResourceDesktop({ step }: { step: number }) {
  const rows = [
    ["줄인 요청량", "128 MiB", C.blue],
    ["분리할 때의 블록 상한", "32개씩 쓰면 블록 8개", C.teal],
    ["합칠 때의 블록 상한", "72개씩 쓰면 블록 3개", C.amber],
    ["적용 전 확인", "중앙값과 p95가 줄었을까?", C.violet],
  ] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 700 300" role="img" aria-label="커널을 합쳐 줄인 요청량과 레지스터 부담으로 줄어드는 블록 수">
    {rows.map(([a, b, color], index) => {
      const y = 30 + index * 58;
      return <g key={a} opacity={index > step ? 0.4 : 1}>
        <rect x="52" y={y} width="596" height="44" rx="9" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} />
        <text x="72" y={y + 27} fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text>
        <text x="626" y={y + 27} textAnchor="end" fontSize="13" fontWeight="700" fill={index === step ? color : C.muted}>{b}</text>
        {index < rows.length - 1 && <><line x1="66" y1={y + 44} x2="66" y2={y + 58} stroke={color} /><circle cx="66" cy={y + 58} r="2.1" fill={color} /></>}
      </g>;
    })}
    <text x="350" y="278" textAnchor="middle" fontSize="13" fill={C.muted}>레지스터만 센 상한이다. 배정 단위와 다른 자원의 한도도 살핀다</text>
  </svg>;
}

function ResourceMobile({ step }: { step: number }) {
  const rows = [
    ["요청량 감소", "128 MiB"],
    ["레지스터 32개", "65,536 ÷ 8,192 = 8개"],
    ["레지스터 72개", "65,536 ÷ 18,432 의 몫 3개"],
    ["판단", "중앙값과 p95, 자원 사용량"],
  ];
  return <svg className="block sm:!hidden" viewBox="0 0 300 340" role="img" aria-label="줄어든 요청량과 블록 수, 측정할 항목">
    {rows.map(([a, b], index) => {
      const y = 18 + index * 76;
      const color = [C.blue, C.teal, C.amber, C.violet][index];
      return <g key={a} opacity={index > step ? 0.42 : 1}>
        <rect x="34" y={y} width="232" height="56" rx="10" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} />
        <text x="54" y={y + 23} fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text>
        <text x="246" y={y + 39} textAnchor="end" fontSize="13" fontWeight="700" fill={index === step ? color : C.muted}>{b}</text>
        {index < rows.length - 1 && <><line x1="46" y1={y + 56} x2="46" y2={y + 76} stroke={color} /><circle cx="46" cy={y + 76} r="2.1" fill={color} /></>}
      </g>;
    })}
  </svg>;
}

export function FusionResourceViz() {
  return <StepViz steps={RESOURCE_STEPS}>{step => <><ResourceMobile step={step} /><ResourceDesktop step={step} /></>}</StepViz>;
}

const RELEASE_STEPS = [
  { label: "먼저 기준 구현과 같은 답을 내는지 확인한다", body: "입력 크기와 자료형, 경계 조건과 허용 오차를 고정한다. 통과한 후보끼리만 속도를 비교한다." },
  { label: "요청량을 128MiB 줄였을 때 실제 전송량을 잰다", body: "프로파일러의 조건을 맞춰 요청량과 캐시와 DRAM에서 오간 양을 구분한다." },
  { label: "레지스터와 스필, 공유 메모리와 실행 가능한 워프 수를 확인한다", body: "한 수치로 결론 내리기 전에 생성된 코드와 커널의 시간 흐름을 함께 본다." },
  { label: "같은 일을 끝낼 때까지 걸린 시간의 중앙값과 p95를 비교한다", body: "어떤 크기에서 더 느려졌다면 합치는 범위를 줄인다. CPU가 실행을 요청하는 비용은 CUDA 그래프로 더 줄일 수 있다." },
] as const;

const RELEASE_ROWS = [
  ["정확도", "결과와 허용 오차", C.blue],
  ["전송량", "요청량과 실측량", C.teal],
  ["자원", "레지스터·스필·워프", C.amber],
  ["적용", "전체 중앙값과 p95", C.violet],
] as const;

function ReleaseDesktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 280" role="img" aria-label="커널을 합치기 전후의 검증 순서">
    {RELEASE_ROWS.map(([a, b, color], index) => {
      const x = 28 + index * 169;
      return <g key={a} opacity={index > step ? 0.4 : 1}>
        <rect x={x} y="66" width="145" height="114" rx="12" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} />
        <text x={x + 72.5} y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text>
        <text x={x + 72.5} y="132" textAnchor="middle" fontSize="13" fill={C.muted}>{b}</text>
        <text x={x + 72.5} y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? color : C.muted}>{index < step ? "통과" : index === step ? "확인 중" : "대기"}</text>
        {index < RELEASE_ROWS.length - 1 && <><line x1={x + 145} y1="123" x2={x + 169} y2="123" stroke={color} /><circle cx={x + 169} cy="123" r="2.2" fill={color} /></>}
      </g>;
    })}
    <text x="350" y="228" textAnchor="middle" fontSize="13" fontWeight="700" fill={step === 3 ? C.violet : C.red}>{step === 3 ? "효과가 있는 가장 작은 범위를 고른다" : "앞의 조건을 만족하면 다음 기준을 확인한다"}</text>
    <text x="350" y="252" textAnchor="middle" fontSize="13" fill={C.muted}>CPU가 남은 커널을 호출하는 비용은 CUDA 그래프로 줄일 수 있다</text>
  </svg>;
}

function ReleaseMobile({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 340" role="img" aria-label="커널을 합친 구현을 선택하는 기준">
    {RELEASE_ROWS.map(([a, b, color], index) => {
      const y = 18 + index * 72;
      return <g key={a} opacity={index > step ? 0.42 : 1}>
        <rect x="34" y={y} width="232" height="52" rx="9" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} />
        <text x="54" y={y + 22} fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text>
        <text x="246" y={y + 39} textAnchor="end" fontSize="13" fill={C.muted}>{b}</text>
        {index < RELEASE_ROWS.length - 1 && <><line x1="46" y1={y + 52} x2="46" y2={y + 72} stroke={color} /><circle cx="46" cy={y + 72} r="2.1" fill={color} /></>}
      </g>;
    })}
    <text x="150" y="326" textAnchor="middle" fontSize="13" fontWeight="700" fill={step === 3 ? C.violet : C.red}>{step === 3 ? "효과를 내는 최소 범위" : "정답이 틀리면 중단한다"}</text>
  </svg>;
}

export function FusionReleaseViz() {
  return <StepViz steps={RELEASE_STEPS}>{step => <><ReleaseMobile step={step} /><ReleaseDesktop step={step} /></>}</StepViz>;
}
