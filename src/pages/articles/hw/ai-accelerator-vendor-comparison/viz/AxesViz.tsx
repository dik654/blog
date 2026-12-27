import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "실제로 배치할 수 있는 후보를 남긴다",
    body: "자체 데이터센터에는 제조사 서버와 통합 랙을 검토한다. 수요가 늘 때 쓸 클라우드는 해당 지역에서 할당량을 확보할 수 있어야 한다. 제품 페이지에서 볼 수 있는 장치도 따로 확인한다.",
  },
  {
    label: "가중치와 KV 캐시, 작업 공간이 실제 HBM에 들어갈까?",
    body: "70B 모델이 32K 문맥의 요청 8개를 동시에 처리하려면 실행 여유를 빼고도 210.4 GiB가 필요하다. 192 GiB 이하로는 한 장에 안 들어간다. 더 큰 후보도 직접 올려 본다.",
  },
  {
    label: "모델을 나눌 때 한 요청이 지나는 통신 경로를 찾는다",
    body: "텐서 병렬 처리에서 집단 통신이 내부의 고속 연결로 끝나는지 랙 사이의 네트워크를 지나는지에 따라 p95 TPOT가 달라진다.",
  },
  {
    label: "같은 파일로 기능과 정확도를 확인한다",
    body: "실제 실행 환경에서 다른 경로로 돌아가는 연산이 있는지 살핀다. 양자화와 캐시, 배치 처리와 관측 기능도 시험한다.",
  },
  {
    label: "같은 요청과 운영 조건에서 고른다",
    body: "p95 TTFT와 TPOT, 처리량과 전력, 초기 기동과 복구를 같은 표에 기록한다. 최대 연산량(FLOPS)만으로는 실제 결과를 알 수 없다.",
  },
] as const;

const GATES = [
  { name: "배치 경계", detail: "살 수 있나 · quota 있나", color: "#2563eb" },
  { name: "HBM 적합성", detail: "최소 210.4GiB + 여유", color: "#7c3aed" },
  { name: "통신 domain", detail: "한 요청의 collective 경로", color: "#0f766e" },
  { name: "Software", detail: "기능 · 정확도 · fallback", color: "#c2410c" },
  { name: "실측·운영", detail: "p95 · 전력 · 복구 · 비용", color: "#be123c" },
] as const;

function DesktopFlow({ step }: { step: number }) {
  return (
    <svg className="!hidden sm:!block" viewBox="0 0 760 190" role="img" aria-label="가속기 선택의 다섯 관문을 왼쪽부터 통과하는 흐름">
      {GATES.map((gate, index) => {
        const x = 10 + index * 150;
        const active = index <= step;
        return (
          <g key={gate.name}>
            {index > 0 && (
              <g>
                <line x1={x - 22} y1="88" x2={x - 6} y2="88" stroke={active ? gate.color : "#cbd5e1"} strokeWidth="1.2" />
                <circle cx={x - 6} cy="88" r="2.4" fill={active ? gate.color : "#cbd5e1"} />
              </g>
            )}
            <rect x={x} y="48" width="128" height="80" rx="12" fill={active ? `${gate.color}12` : "#94a3b80a"} stroke={active ? gate.color : "#cbd5e1"} strokeWidth={index === step ? 1.25 : 1} />
            <text x={x + 64} y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={active ? gate.color : "#64748b"}>{index + 1}. {gate.name}</text>
            <text x={x + 64} y="98" textAnchor="middle" fontSize="8.8" fill="currentColor">{gate.detail}</text>
            <text x={x + 64} y="116" textAnchor="middle" fontSize="8.6" fill={index === step ? gate.color : "#64748b"}>{index === step ? "지금 확인" : index < step ? "통과" : "다음 관문"}</text>
          </g>
        );
      })}
      <text x="380" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill={GATES[step].color}>{STEPS[step].label}</text>
      <text x="380" y="177" textAnchor="middle" fontSize="8.8" fill="#64748b">고정 사례 · BF16 70B · 32K · 동시 요청 8 · 자체 랙 기본 + cloud burst</text>
    </svg>
  );
}

function MobileFlow({ step }: { step: number }) {
  return (
    <svg className="block sm:!hidden" viewBox="0 0 300 330" role="img" aria-label="모바일용 가속기 선택의 다섯 관문 흐름">
      {GATES.map((gate, index) => {
        const y = 8 + index * 58;
        const active = index <= step;
        return (
          <g key={gate.name}>
            {index > 0 && (
              <g>
                <line x1="150" y1={y - 16} x2="150" y2={y - 4} stroke={active ? gate.color : "#cbd5e1"} strokeWidth="1.2" />
                <circle cx="150" cy={y - 4} r="2.4" fill={active ? gate.color : "#cbd5e1"} />
              </g>
            )}
            <rect x="25" y={y} width="250" height="42" rx="10" fill={active ? `${gate.color}12` : "#94a3b80a"} stroke={active ? gate.color : "#cbd5e1"} strokeWidth={index === step ? 1.25 : 1} />
            <text x="42" y={y + 18} fontSize="10.5" fontWeight="700" fill={active ? gate.color : "#64748b"}>{index + 1}. {gate.name}</text>
            <text x="42" y={y + 33} fontSize="8.8" fill="currentColor">{gate.detail}</text>
            <text x="260" y={y + 26} textAnchor="end" fontSize="8.8" fontWeight="700" fill={index === step ? gate.color : "#64748b"}>{index === step ? "확인" : index < step ? "통과" : "대기"}</text>
          </g>
        );
      })}
      <text x="150" y="314" textAnchor="middle" fontSize="8.8" fill="#64748b">70B · 32K · 동시 8 · 자체 랙 + cloud burst</text>
    </svg>
  );
}

export default function AxesViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <>
          <MobileFlow step={step} />
          <DesktopFlow step={step} />
        </>
      )}
    </StepViz>
  );
}
