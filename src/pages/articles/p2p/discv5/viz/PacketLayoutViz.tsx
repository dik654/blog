import SceneShell from "./SceneShell";

/**
 * 본문 대응: #wire — packet = masking-iv || masked-header || message.
 * 목적지 ID의 앞 16바이트를 키로 삼아 헤더를 가린다.
 * Body는 방향별 16-byte key·12-byte nonce의 AES-128-GCM, IV와 unmasked header는 AAD.
 * WHOAREYOU는 본문이 없다. 패킷 크기 범위는 63~1280바이트다. 구역 폭은 실제 비율과 다르다.
 */
const SCENES = [
  {
    label: "패킷의 세 부분",
    summary: "iv ‖ header ‖ message",
    note: "마스킹 IV, 가린 헤더, 메시지가 순서대로 온다. 헤더에는 고정 헤더와 패킷 종류마다 다른 인증 데이터가 있다. 칸 폭은 실제 바이트 수에 비례하지 않는다.",
  },
  {
    label: "헤더 마스킹",
    summary: "key = 목적지 node ID 앞 16B",
    note: "목적지 노드 ID의 앞 16바이트를 키로 쓰는 AES-CTR로 헤더를 가린다. 목적지 노드 ID를 알면 같은 키를 계산할 수 있다. 규격은 이 처리를 고유한 패킷 형식을 덜 드러내기 위한 마스킹으로 구분한다. 이 단계에서는 기밀성과 송신자 인증을 보장하지 않는다.",
  },
  {
    label: "본문 암호화",
    summary: "AES-128-GCM · 16B key · 12B nonce",
    note: "방향별 16바이트 세션 키와 12바이트 일회용 값으로 메시지를 AES-128-GCM 방식으로 암호화한다. 마스킹 IV와 가리기 전 헤더는 추가 인증 데이터(AAD)로 GCM 태그 계산에 포함한다.",
  },
  {
    label: "헤더가 바뀌면",
    summary: "AAD 변경 → tag 검증 실패",
    note: "헤더가 바뀌면 수신자가 다시 계산한 태그가 받은 태그와 달라 검증에 실패한다. 이 기능은 본문의 AES-GCM이 맡는다.",
  },
  {
    label: "WHOAREYOU",
    summary: "message body 없음",
    note: "WHOAREYOU에는 메시지 본문이 없다. 일반 메시지와 핸드셰이크 패킷에는 암호화한 본문이 들어간다. 첫 패킷을 키 없이 보낼 때는 그 자리에 무작위 값을 넣는다.",
  },
  {
    label: "크기 경계",
    summary: "63 B ≤ packet ≤ 1280 B",
    note: "63~1280바이트는 마스킹 IV와 헤더, 인증 데이터, GCM 태그까지 합친 전체 패킷 크기다. 메시지의 첫 RLP 항목인 요청 ID는 최대 8바이트이며 답에 그대로 넣어야 한다.",
  },
] as const;

const INK = "#334155";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const MASK = "#b45309";
const AAD = "#2563eb";
const BODY = "#7c3aed";
const FAIL = "#dc2626";

const Y = 46;
const H = 36;
const SEG = {
  iv: { x: 10, w: 62 },
  sh: { x: 72, w: 72 },
  ad: { x: 144, w: 72 },
  msg: { x: 216, w: 104 },
  tag: { x: 320, w: 30 },
};

export default function PacketLayoutViz() {
  return (
    <SceneShell
      eyebrow="패킷의 구조"
      title="헤더를 가리고 세션 키로 본문을 보호한다"
      description="한 줄이 UDP 패킷 하나다. 칸 폭은 바이트 수에 비례하지 않는다. 색으로 각 영역에 적용하는 처리를 구분했다."
      ariaLabel="Discv5 packet의 masking-iv, masked-header, message 구역과 각 구역의 보호 방식"
      scenes={SCENES}
      render={(active) => {
        const masked = active === 1;
        const aad = active === 2 || active === 3;
        const encrypted = active === 2 || active === 3;
        const noBody = active === 4;
        const headerStroke = masked ? MASK : aad ? AAD : LINE;
        const headerFill = masked ? "#fef3c7" : aad ? "#dbeafe" : "#f8fafc";
        const ivFill = aad ? "#dbeafe" : "#f8fafc";
        const ivStroke = aad ? AAD : LINE;
        return (
          <svg viewBox="0 0 360 200" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {/* 위쪽 구역 이름 */}
            <text x={SEG.iv.x + SEG.iv.w / 2} y={Y - 22} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>masking-iv</text>
            <text x={SEG.sh.x + SEG.sh.w} y={Y - 22} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>masked-header</text>
            <text x={SEG.msg.x + (SEG.msg.w + SEG.tag.w) / 2} y={Y - 22} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>message</text>
            <line x1={SEG.sh.x + 2} x2={SEG.ad.x + SEG.ad.w - 2} y1={Y - 12} y2={Y - 12} stroke={LINE} strokeWidth={1} />
            <line x1={SEG.msg.x + 2} x2={SEG.tag.x + SEG.tag.w - 2} y1={Y - 12} y2={Y - 12} stroke={LINE} strokeWidth={1} />

            {/* 구역 */}
            <rect x={SEG.iv.x} y={Y} width={SEG.iv.w} height={H} fill={ivFill} stroke={ivStroke} strokeWidth={1} />
            <text x={SEG.iv.x + SEG.iv.w / 2} y={Y + 22} textAnchor="middle" fontSize={10} fill={INK}>IV</text>
            <rect x={SEG.sh.x} y={Y} width={SEG.sh.w} height={H} fill={headerFill} stroke={headerStroke} strokeWidth={1} />
            <text x={SEG.sh.x + SEG.sh.w / 2} y={Y + 22} textAnchor="middle" fontSize={10} fill={INK}>static-header</text>
            <rect x={SEG.ad.x} y={Y} width={SEG.ad.w} height={H} fill={headerFill} stroke={headerStroke} strokeWidth={1} />
            <text x={SEG.ad.x + SEG.ad.w / 2} y={Y + 22} textAnchor="middle" fontSize={10} fill={INK}>authdata</text>
            {noBody ? (
              <>
                <rect x={SEG.msg.x} y={Y} width={SEG.msg.w + SEG.tag.w} height={H} fill="none" stroke={LINE} strokeWidth={1} strokeDasharray="3 3" />
                <text x={SEG.msg.x + (SEG.msg.w + SEG.tag.w) / 2} y={Y + 22} textAnchor="middle" fontSize={10} fill={MUTED}>body 없음</text>
              </>
            ) : (
              <>
                <rect x={SEG.msg.x} y={Y} width={SEG.msg.w} height={H} fill={encrypted ? "#ede9fe" : "#f8fafc"} stroke={encrypted ? BODY : LINE} strokeWidth={1} />
                <text x={SEG.msg.x + SEG.msg.w / 2} y={Y + 22} textAnchor="middle" fontSize={10} fill={INK}>{encrypted ? "암호문" : "body"}</text>
                <rect x={SEG.tag.x} y={Y} width={SEG.tag.w} height={H} fill={encrypted ? "#ede9fe" : "#f8fafc"} stroke={encrypted ? BODY : LINE} strokeWidth={1} />
                <text x={SEG.tag.x + SEG.tag.w / 2} y={Y + 22} textAnchor="middle" fontSize={9} fill={INK}>tag</text>
              </>
            )}

            {/* 아래 장면별 설명 */}
            {active === 0 && (
              <g>
                <text x={180} y={112} textAnchor="middle" fontSize={10.5} fill={INK}>header = static-header + authdata</text>
                <text x={180} y={132} textAnchor="middle" fontSize={10} fill={MUTED}>인증 데이터는 패킷 종류마다 다르다</text>
                <text x={180} y={168} textAnchor="middle" fontSize={10} fill={MUTED}>칸 폭은 실제 크기에 비례하지 않는다</text>
              </g>
            )}
            {active === 1 && (
              <g>
                <rect x={52} y={108} width={256} height={30} rx={8} fill="#ffffff" stroke={MASK} strokeWidth={1} />
                <text x={180} y={127} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MASK}>key = 목적지 node ID의 앞 16 byte</text>
                {/* masking은 static-header와 authdata 둘 다에 걸리므로 두 칸의 경계(헤더 가운데)를 가리킨다. */}
                <line x1={SEG.ad.x} y1={108} x2={SEG.ad.x} y2={Y + H + 3} stroke={MASK} strokeWidth={1} />
                <path d={`M${SEG.ad.x - 5} ${Y + H + 9} L${SEG.ad.x} ${Y + H + 2} L${SEG.ad.x + 5} ${Y + H + 9}`} fill="none" stroke={MASK} strokeWidth={1} />
                <text x={SEG.ad.x + 6} y={98} fontSize={9.5} fill={MASK}>AES-CTR · header 전체</text>
                <text x={180} y={162} textAnchor="middle" fontSize={10} fill={INK}>목적지 node ID를 아는 누구나 같은 key → header를 풂</text>
                <text x={180} y={182} textAnchor="middle" fontSize={10} fontWeight={700} fill={MASK}>위장(masking) · 기밀성·송신자 인증 아님</text>
              </g>
            )}
            {(active === 2 || active === 3) && (
              <g>
                <line x1={SEG.iv.x} x2={SEG.ad.x + SEG.ad.w} y1={Y + H + 10} y2={Y + H + 10} stroke={AAD} strokeWidth={1} />
                <text x={(SEG.iv.x + SEG.ad.x + SEG.ad.w) / 2} y={Y + H + 26} textAnchor="middle" fontSize={10} fontWeight={700} fill={AAD}>AAD · 보이지만 tag 계산에 들어감</text>
                <line x1={SEG.msg.x} x2={SEG.tag.x + SEG.tag.w} y1={Y + H + 10} y2={Y + H + 10} stroke={BODY} strokeWidth={1} />
                <text x={SEG.msg.x + (SEG.msg.w + SEG.tag.w) / 2} y={Y + H + 26} textAnchor="middle" fontSize={10} fontWeight={700} fill={BODY}>AES-128-GCM</text>
                {active === 2 ? (
                  <>
                    <text x={180} y={150} textAnchor="middle" fontSize={10} fill={INK}>방향별 session key 16 B + nonce 12 B</text>
                    <text x={180} y={170} textAnchor="middle" fontSize={10} fill={MUTED}>tag 16 B가 붙어 암호문은 plaintext보다 16 B 김</text>
                  </>
                ) : (
                  <>
                    <rect x={SEG.ad.x + 1.5} y={Y + 1.5} width={SEG.ad.w - 3} height={H - 3} fill="none" stroke={FAIL} strokeWidth={1.25} strokeDasharray="3 2" />
                    <text x={SEG.ad.x + SEG.ad.w / 2} y={Y - 3} textAnchor="middle" fontSize={9} fontWeight={700} fill={FAIL}>바뀜</text>
                    <text x={180} y={150} textAnchor="middle" fontSize={10} fill={INK}>수신자가 다시 계산한 tag ≠ 붙어 온 tag</text>
                    <text x={180} y={172} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={FAIL}>GCM tag 검증 실패</text>
                  </>
                )}
              </g>
            )}
            {active === 4 && (
              <g>
                <text x={180} y={116} textAnchor="middle" fontSize={10.5} fill={INK}>WHOAREYOU: IV와 header만 있음</text>
                <text x={180} y={138} textAnchor="middle" fontSize={10} fill={MUTED}>암호화된 body는 ordinary·handshake packet만 가짐</text>
              </g>
            )}
            {active === 5 && (
              <g>
                <line x1={20} x2={340} y1={140} y2={140} stroke={LINE} strokeWidth={1} />
                <rect x={36} y={132} width={290} height={16} fill="#dcfce7" stroke="#16a34a" strokeWidth={1} />
                <line x1={36} x2={36} y1={126} y2={154} stroke={INK} strokeWidth={1} />
                <line x1={326} x2={326} y1={126} y2={154} stroke={INK} strokeWidth={1} />
                <text x={36} y={170} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>63 B</text>
                <text x={326} y={170} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>1280 B</text>
                <text x={181} y={144} textAnchor="middle" fontSize={9.5} fill="#166534">packet 전체 길이가 들어가야 할 범위</text>
                <text x={180} y={112} textAnchor="middle" fontSize={10} fill={INK}>IV + header(authdata 포함) + 암호문 + tag 합계</text>
                <text x={180} y={190} textAnchor="middle" fontSize={9.5} fill={MUTED}>눈금은 대략적인 값이다</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
