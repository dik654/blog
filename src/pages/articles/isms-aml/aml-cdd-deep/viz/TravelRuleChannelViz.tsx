import SceneShell from "./SceneShell";

/**
 * 본문 대응: #risk-refresh-edd 네 번째 문단 — Travel Rule.
 * 가상자산 이전(on-chain)과 송·수신인 정보 메시지는 서로 다른 길로 가고 transfer ID와 message receipt로 묶입니다.
 * 금액 기준·시행일은 다음 문단의 날짜 경계를 따르므로 이 그림에 넣지 않습니다.
 */
const SCENES = [
  {
    label: "가상자산 이전",
    summary: "보내는 주소와 받는 주소",
    note: "블록체인에 기록된 주소를 보면 어느 주소에서 어느 주소로 가상자산이 이동했는지 알 수 있다. 그 기록만으로 실제로 보낸 사람과 받은 사람을 확인하기는 어렵다.",
  },
  {
    label: "당사자 정보 전달",
    summary: "송금인과 수취인, 사업자와 지갑 유형",
    note: "정보 제공 의무가 적용되면 가상자산사업자끼리 필요한 당사자 정보를 주고받는다. 상대 사업자와 지갑 유형에 따라 어떤 절차가 적용되는지 확인한다.",
  },
  {
    label: "이전 번호로 대조",
    summary: "같은 이전 건과 수신 기록",
    note: "두 기록이 같은 이전 건을 가리키는지 번호로 대조한다. 상대 사업자가 당사자 정보를 받았다는 기록과 가상자산 이전 결과를 따로 확인한다.",
  },
  {
    label: "개인 정보 보호",
    summary: "암호화와 접근 제한, 보관 기간",
    note: "필요한 정보만 담아 암호화한다. 업무에 따라 접근 권한을 제한하고 법령에 맞게 보관 기간을 관리한다.",
  },
] as const;

const SEND_X = 6;
const RECV_X = 254;
const BOX_W = 100;
const CHAIN_Y = 56;
const MSG_Y = 128;

function Lane({ y, label, on, dashed, color }: { y: number; label: string; on: boolean; dashed?: boolean; color: string }) {
  const x1 = SEND_X + BOX_W + 4;
  const x2 = RECV_X - 4;
  return (
    <g opacity={on ? 1 : 0.2}>
      <line x1={x1} x2={x2 - 6} y1={y} y2={y} stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "5 3" : undefined} />
      <path d={`M${x2 - 7} ${y - 4} L${x2} ${y} L${x2 - 7} ${y + 4}`} fill="none" stroke={color} strokeWidth={1.25} />
      <text x={(x1 + x2) / 2} y={y - 8} fontSize={11} textAnchor="middle" fontWeight={600} fill={color}>{label}</text>
    </g>
  );
}

function Vasp({ x, title, person }: { x: number; title: string; person: string }) {
  return (
    <g>
      <rect x={x} y={18} width={BOX_W} height={150} rx={10} fill="none" stroke="#64748b" strokeWidth={1} />
      <text x={x + BOX_W / 2} y={36} fontSize={12} textAnchor="middle" fontWeight={700} fill="currentColor">{title}</text>
      <text x={x + BOX_W / 2} y={160} fontSize={10} textAnchor="middle" fill="#64748b">{person}</text>
    </g>
  );
}

export default function TravelRuleChannelViz() {
  return (
    <SceneShell
      eyebrow="트래블룰과 두 가지 기록"
      title="사업자가 받은 자료는 어느 이전 건에 해당할까?"
      description="위쪽에는 가상자산이 이동한 주소가 보인다. 송금인과 수취인에 관한 정보는 아래쪽 경로로 전달한다. 두 기록이 가리키는 이전 번호를 맞춰 본다."
      note="금액과 상대 사업자, 개인지갑에 따라 적용할 기준은 거래한 날의 법령과 감독 규정에서 확인한다."
      ariaLabel="가상자산이 이동한 주소와 두 사업자가 주고받은 송금인 및 수취인 정보를 이전 번호로 연결하는 순서"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 200" className="mx-auto h-auto w-full max-w-[480px] text-foreground" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <Vasp x={SEND_X} title="송금 사업자" person="송금인" />
          <Vasp x={RECV_X} title="수취 사업자" person="수취인" />

          <rect x={SEND_X + 14} y={CHAIN_Y - 12} width={72} height={24} rx={6} fill="none" stroke="#2563eb" strokeWidth={1} />
          <text x={SEND_X + 50} y={CHAIN_Y + 4} fontSize={10} textAnchor="middle" fill="#2563eb">보내는 주소</text>
          <rect x={RECV_X + 14} y={CHAIN_Y - 12} width={72} height={24} rx={6} fill="none" stroke="#2563eb" strokeWidth={1} />
          <text x={RECV_X + 50} y={CHAIN_Y + 4} fontSize={10} textAnchor="middle" fill="#2563eb">받는 주소</text>
          <Lane y={CHAIN_Y} label="가상자산 이전" on color="#2563eb" />
          <text x={180} y={CHAIN_Y + 18} fontSize={10} textAnchor="middle" fill="#64748b">주소로는 신원 확인이 어렵다</text>

          <g opacity={active >= 1 ? 1 : 0.15}>
            <rect x={SEND_X + 3} y={MSG_Y - 22} width={94} height={44} rx={6} fill="none" stroke="#d97706" strokeWidth={1} />
            <text x={SEND_X + 50} y={MSG_Y - 7} fontSize={10} textAnchor="middle" fill="#d97706">당사자 정보</text>
            <text x={SEND_X + 50} y={MSG_Y + 9} fontSize={10} textAnchor="middle" fill="#d97706">사업자와 지갑 유형</text>
          </g>
          <Lane y={MSG_Y} label="정보 전달" on={active >= 1} dashed color="#d97706" />

          {active >= 2 ? (
            <g>
              <rect x={152} y={CHAIN_Y + 24} width={56} height={20} rx={6} fill="none" stroke="#16a34a" strokeWidth={1} />
              <text x={180} y={CHAIN_Y + 38} fontSize={10} textAnchor="middle" fontWeight={700} fill="#16a34a">이전 번호</text>
              <line x1={180} x2={180} y1={CHAIN_Y + 22} y2={CHAIN_Y + 24} stroke="#16a34a" strokeWidth={1} />
              <line x1={180} x2={180} y1={CHAIN_Y + 44} y2={MSG_Y - 22} stroke="#16a34a" strokeWidth={1} />
              <line x1={RECV_X - 4} x2={SEND_X + BOX_W + 10} y1={MSG_Y + 20} y2={MSG_Y + 20} stroke="#16a34a" strokeWidth={1} strokeDasharray="2 2" />
              <path d={`M${SEND_X + BOX_W + 11} ${MSG_Y + 16} L${SEND_X + BOX_W + 4} ${MSG_Y + 20} L${SEND_X + BOX_W + 11} ${MSG_Y + 24}`} fill="none" stroke="#16a34a" strokeWidth={1} />
              <text x={180} y={MSG_Y + 33} fontSize={10} textAnchor="middle" fill="#16a34a">수신 확인</text>
            </g>
          ) : null}

          {active >= 3 ? (
            <g>
              <rect x={SEND_X} y={176} width={RECV_X + BOX_W - SEND_X} height={20} rx={6} fill="none" stroke="#64748b" strokeWidth={1} strokeDasharray="3 2" />
              <text x={180} y={190} fontSize={10} textAnchor="middle" fill="currentColor">필요한 정보만 암호화하고 접근과 보관을 제한한다</text>
            </g>
          ) : null}
        </svg>
      )}
    />
  );
}
