import SceneShell from "./SceneShell";

/**
 * 본문 대응: #need — 분담·관찰·이의 절차가 각각 다른 문제를 맡고, 대응은 그 확인 뒤에 온다.
 * 되돌아가는 선 = 이의 절차가 기록을 고치는 길.
 */
const BOXES = [
  { name: "분담 규칙", ask: "얼마를 누구에게", x: 4 },
  { name: "관찰", ask: "냈나·청소했나", x: 94 },
  { name: "이의 절차", ask: "기록이 맞나", x: 184 },
  { name: "대응", ask: "확인 뒤 무엇을", x: 274 },
];
const BOX_W = 82;

const SCENES = [
  { label: "분담 규칙", summary: "얼마를 누구에게", on: 0, note: "가게마다 2만 원씩 내는 방식이 언제나 공정한 것은 아니다. 가게 크기와 이용량, 감당할 여력을 반영할지 구성원이 정한다. 누가 규칙을 바꿀 수 있는지도 함께 정한다." },
  { label: "관찰", summary: "실제 납부 · 청소 확인", on: 1, note: "약속이 있어도 실제로 누가 돈을 냈고 어디를 청소했는지는 따로 확인해야 한다. 납부 기록과 청소 기록이 여기에 쓰인다." },
  { label: "이의 절차", summary: "틀린 기록을 고치는 길", on: 2, note: "기록이 틀리거나 예외로 볼 사정이 있으면 이 절차를 통해 확인한 내용을 고친다. 그림에서는 되돌아가는 선으로 표시했다." },
  { label: "이의 길이 없다면", summary: "기록은 보여도 고칠 수 없음", on: -1, note: "납부 명단이 잘 보여도 반론을 제기할 수 없다면 잘못된 기록이 계속 남을 수 있다. 기록을 보는 일과 정정하는 일은 별개의 문제다." },
  { label: "대응", summary: "사실을 먼저 확인한다", on: 3, note: "사실을 확인한 뒤 규칙 위반에 대응한다. 안내와 정정, 지급 일정 조정은 반복 위반에 대한 대응과 구별할 수 있다. 구체적인 제재가 가능한지는 계약과 현지 법도 확인해야 한다." },
] as const;

export default function DeviceFlowViz() {
  return (
    <SceneShell
      eyebrow="세 장치와 대응의 순서"
      title="어떻게 나누고 누가 확인하며 어디서 고칠까?"
      description="왼쪽에서 오른쪽으로 읽는다. 네모 안의 작은 글씨는 각 단계에서 답할 질문이다."
      ariaLabel="분담 규칙, 관찰, 이의 절차, 대응의 순서와 되돌아가는 길"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const cut = active === 3;
        const backOn = active === 2;
        const backColor = cut ? "#dc2626" : backOn ? "#2563eb" : "#94a3b8";
        return (
          <svg key={scene.label} viewBox="0 0 360 172" className="mx-auto h-auto w-full max-w-[560px] text-foreground" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {BOXES.map((box, index) => {
              const on = scene.on === index || (cut && index === 2);
              return (
                <g key={box.name}>
                  <rect x={box.x} y={12} width={BOX_W} height={48} rx={8} fill={on ? "#2563eb" : "#94a3b8"} fillOpacity={on ? 0.14 : 0.08} stroke={on ? "#2563eb" : "#94a3b8"} strokeWidth={on ? 1.25 : 1} />
                  <text x={box.x + BOX_W / 2} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="currentColor">{box.name}</text>
                  <text x={box.x + BOX_W / 2} y={49} textAnchor="middle" fontSize={11} fill="#64748b">{box.ask}</text>
                  {index < 3 && <path d={`M${box.x + BOX_W + 1} 36 h5 m-3 -3 l3 3 l-3 3`} fill="none" stroke="#64748b" strokeWidth={1} />}
                </g>
              );
            })}
            <path d="M225 60 V88 H135 V66" fill="none" stroke={backColor} strokeWidth={backOn || cut ? 1.25 : 1} strokeDasharray={cut ? "4 3" : undefined} />
            <path d="M131 70 L135 62 L139 70" fill="none" stroke={backColor} strokeWidth={1} />
            {cut && <text x={180} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill="#dc2626">×</text>}
            <text x={180} y={108} textAnchor="middle" fontSize={12} fill={cut ? "#dc2626" : backOn ? "#2563eb" : "#64748b"}>
              {cut ? "반론할 수 없으면 기록이 그대로 남을 수 있음" : "기록이 틀렸거나 예외 사정이 있으면 고침"}
            </text>
            <path d="M315 60 V116 M179 124 V116 H315 M302 116 V124" fill="none" stroke={scene.on === 3 ? "#2563eb" : "#94a3b8"} strokeWidth={1} />
            {[{ x: 118, w: 122, t: "안내·정정·일정 조정" }, { x: 248, w: 108, t: "반복 위반 대응" }].map((chip) => (
              <g key={chip.t}>
                <rect x={chip.x} y={124} width={chip.w} height={32} rx={8} fill="none" stroke={scene.on === 3 ? "#2563eb" : "#94a3b8"} strokeWidth={1} />
                <text x={chip.x + chip.w / 2} y={144} textAnchor="middle" fontSize={12} fill={scene.on === 3 ? "currentColor" : "#64748b"}>{chip.t}</text>
              </g>
            ))}
          </svg>
        );
      }}
    />
  );
}
