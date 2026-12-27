import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "평소에 쓸 자체 랙과 수요가 늘 때 쓸 클라우드를 나눈다",
    body: "B300과 MI455X, Gaudi 3는 제조사와 랙 단위의 공급 조건을 확인한다. TPU7x와 Trn3는 지역과 할당량을 본다. 용도가 다른 후보는 각각 비교한다.",
  },
  {
    label: "최소 210.4 GiB가 한 장에 들어가는지 살핀다",
    body: "B300 288 GB와 MI455X 432 GB는 한 장에 담을 수 있어도 실행 여유를 확인해야 한다. 128 GB와 144 GB, 192 GiB는 여러 장을 쓰는 방법으로 넘어간다.",
  },
  {
    label: "같은 모델 파일로 정확도와 필수 기능을 확인한다",
    body: "모델을 올린 뒤 지원하지 않는 연산과 CPU로 돌아간 작업, 양자화와 배치 처리, 캐시와 관측 기능을 확인한다. 빠진 기능이 있으면 성능을 따로 비교한다.",
  },
  {
    label: "같은 입력에서 p95 TTFT와 TPOT, 처리량을 잰다",
    body: "문맥 32K에 요청 8개를 동시에 보낸다. 준비된 상태와 처음 시작한 상태를 구별하고 오류와 전력도 함께 기록한다. 평균과 최대 처리량만으로 오래 걸린 요청을 놓치지 않게 한다.",
  },
  {
    label: "평소 수요와 추가 수요에 맞는 조합을 고른다",
    body: "전력과 냉각, 클라우드 요금과 이식, 초기 기동과 장애 복구까지 포함한다. 맡길 일마다 이 조건에 맞는 후보를 고른다.",
  },
] as const;

const C = { deploy: "#2563eb", memory: "#7c3aed", feature: "#0f766e", perf: "#c2410c", ops: "#be123c", muted: "#64748b" };
const ROWS = [
  { label: "배치", value: "자체 랙 base / cloud burst", color: C.deploy },
  { label: "HBM", value: "한 장 후보 / sharded 후보", color: C.memory },
  { label: "기능", value: "정확도 · fallback · serving", color: C.feature },
  { label: "성능", value: "p95 TTFT · TPOT · token/s", color: C.perf },
  { label: "운영", value: "전력 · 비용 · cold · 복구", color: C.ops },
] as const;

function DesktopGate({ step }: { step: number }) {
  return (
    <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="가속기 후보에 배치 메모리 기능 성능 운영 증거를 차례로 채우는 관문">
      <rect x="24" y="28" width="152" height="250" rx="14" fill="#2563eb0a" stroke="#94a3b8" strokeWidth="1.2" />
      <text x="100" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.deploy}>공식 문서의 후보</text>
      {[
        "HGX B300",
        "MI455X · Helios",
        "Gaudi 3",
        "TPU7x",
        "Trn3",
      ].map((name, index) => (
        <g key={name}>
          <rect x="42" y={74 + index * 36} width="116" height="26" rx="7" fill="#fff" fillOpacity="0.02" stroke="#cbd5e1" />
          <text x="100" y={91 + index * 36} textAnchor="middle" fontSize="9" fill="currentColor">{name}</text>
        </g>
      ))}
      <line x1="182" y1="153" x2="214" y2="153" stroke={ROWS[step].color} strokeWidth="1.2" />
      <circle cx="214" cy="153" r="3" fill={ROWS[step].color} />

      <rect x="224" y="28" width="472" height="250" rx="14" fill="#64748b08" stroke={ROWS[step].color} strokeWidth="1.25" />
      <text x="248" y="56" fontSize="10.5" fontWeight="700" fill={ROWS[step].color}>고정 workload의 승인 원장</text>
      <text x="676" y="56" textAnchor="end" fontSize="8.8" fill={C.muted}>70B · BF16 · 32K · 동시 8</text>
      {ROWS.map((row, index) => {
        const y = 76 + index * 37;
        const active = index <= step;
        return (
          <g key={row.label}>
            <rect x="246" y={y} width="428" height="29" rx="7" fill={active ? `${row.color}10` : "#94a3b808"} stroke={active ? row.color : "#cbd5e1"} strokeWidth={index === step ? 1.25 : 1} />
            <text x="262" y={y + 19} fontSize="9.5" fontWeight="700" fill={active ? row.color : C.muted}>{index + 1}. {row.label}</text>
            <text x="364" y={y + 19} fontSize="9" fill={active ? "currentColor" : C.muted}>{active ? row.value : "앞 관문을 통과한 뒤 측정"}</text>
            <text x="654" y={y + 19} textAnchor="end" fontSize="8.8" fontWeight="700" fill={index === step ? row.color : C.muted}>{index === step ? "지금 검증" : index < step ? "evidence 저장" : "대기"}</text>
          </g>
        );
      })}
      <text x="360" y="300" textAnchor="middle" fontSize="9" fontWeight="700" fill={step === 4 ? C.ops : C.muted}>{step === 4 ? "자체 랙과 클라우드에 맡길 일을 나눠 고른다" : "사양을 확인한 뒤 실제 성능을 잰다"}</text>
    </svg>
  );
}

function MobileGate({ step }: { step: number }) {
  return (
    <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="모바일용 가속기 후보 승인 원장">
      <rect x="22" y="16" width="256" height="52" rx="10" fill="#2563eb0d" stroke={C.deploy} strokeWidth="1.2" />
      <text x="150" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.deploy}>공식 문서의 다섯 대표 후보</text>
      <text x="150" y="56" textAnchor="middle" fontSize="8.8" fill="currentColor">B300 · MI455X · Gaudi 3 · TPU7x · Trn3</text>
      <line x1="150" y1="72" x2="150" y2="86" stroke={ROWS[step].color} strokeWidth="1.2" />
      <circle cx="150" cy="86" r="2.4" fill={ROWS[step].color} />
      {ROWS.map((row, index) => {
        const y = 92 + index * 52;
        const active = index <= step;
        return (
          <g key={row.label}>
            <rect x="22" y={y} width="256" height="40" rx="9" fill={active ? `${row.color}10` : "#94a3b808"} stroke={active ? row.color : "#cbd5e1"} strokeWidth={index === step ? 1.25 : 1} />
            <text x="38" y={y + 17} fontSize="10" fontWeight="700" fill={active ? row.color : C.muted}>{index + 1}. {row.label}</text>
            <text x="38" y={y + 31} fontSize="8.8" fill={active ? "currentColor" : C.muted}>{active ? row.value : "아직 측정하지 않음"}</text>
            <text x="264" y={y + 25} textAnchor="end" fontSize="8.8" fontWeight="700" fill={index === step ? row.color : C.muted}>{index === step ? "검증" : index < step ? "저장" : "대기"}</text>
          </g>
        );
      })}
      <text x="150" y="371" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={step === 4 ? C.ops : C.muted}>{step === 4 ? "역할별 승인 조합을 선택" : "문서값 → 실행 evidence"}</text>
    </svg>
  );
}

export default function GateViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <>
          <MobileGate step={step} />
          <DesktopGate step={step} />
        </>
      )}
    </StepViz>
  );
}
