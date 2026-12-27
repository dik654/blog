import SceneShell from "./SceneShell";

/**
 * 본문 대응: #finish-verify — transport frame = 2-byte big-endian length + ciphertext.
 * u16 상한 65,535(ciphertext wire 상한), rust-libp2p v0.57.1의 cleartext 상한 64,511 = 65,535 − 1,024.
 * (가정) 100,000 bytes write → 64,511 + 35,489 두 frame.
 */
const WIRE_MAX = 2 ** 16 - 1; // 65,535
const EXTRA = 1024;
const FRAME_MAX = WIRE_MAX - EXTRA; // 64,511
const WRITE = 100000; // (가정)
const REST = WRITE - FRAME_MAX; // 35,489
const fmt = (n: number) => n.toLocaleString("en-US");

const SCENES = [
  { label: "frame 하나의 모양", summary: "2 bytes 길이 + ciphertext", note: "전송 단계에서는 암호문 앞에 2바이트 길이를 붙인다. 큰 자리 바이트부터 적는 빅엔디언 방식이다. 수신자는 이 두 바이트를 먼저 읽어 몇 바이트가 더 올지 확인한다." },
  { label: "2 bytes가 셀 수 있는 최대", summary: `2^16 − 1 = ${fmt(WIRE_MAX)}`, note: `2바이트는 16비트다. 부호 없는 정수로 0부터 ${fmt(WIRE_MAX)}까지 적을 수 있다. 전송할 암호문 하나의 상한은 ${fmt(WIRE_MAX)}바이트다.` },
  { label: "cleartext 상한은 더 작음", summary: `${fmt(WIRE_MAX)} − ${fmt(EXTRA)} = ${fmt(FRAME_MAX)}`, note: `rust-libp2p v0.57.1은 암호화로 길어질 몫으로 ${fmt(EXTRA)}바이트를 남겨 한 프레임에 평문을 최대 ${fmt(FRAME_MAX)}바이트까지 담는다. 이 구현이 정한 여유 공간이다. Noise의 모든 구현에 같은 수치를 적용하지는 않는다.` },
  { label: "큰 write는 나뉨", summary: `${fmt(WRITE)} → ${fmt(FRAME_MAX)} + ${fmt(REST)}`, note: `애플리케이션이 ${fmt(WRITE)}바이트를 한 번에 쓴다고 하자. 첫 프레임에 ${fmt(FRAME_MAX)}바이트, 다음 프레임에 ${fmt(REST)}바이트가 들어간다. 프레임마다 앞에 2바이트로 길이를 적는다.` },
  { label: "검사에 걸리면", summary: "plaintext 없이 연결 종료", note: "길이가 한도를 넘거나, 암호문의 변경 여부를 알려 주는 AEAD 태그 검증이 실패하거나, 읽는 중에 예상 밖의 EOF가 오면 연결을 닫고 평문을 넘기지 않는다. 길이가 맞더라도 태그가 틀리면 거부한다." },
] as const;

const X0 = 16;
const W = 328;
const LEN_W = 34;
const BODY = W - LEN_W;
const px = (bytes: number) => (bytes / WIRE_MAX) * BODY;

function Frame({ y, bytes, label, faded, bad }: { y: number; bytes: number; label: string; faded?: boolean; bad?: boolean }) {
  const bodyW = px(bytes);
  const body = bad ? "#b91c1c" : faded ? "#94a3b8" : "#2563eb";
  return (
    <g>
      <rect x={X0} y={y} width={LEN_W} height={26} rx={3} fill="#f59e0b" />
      <text x={X0 + LEN_W / 2} y={y + 17} fontSize={11} fontWeight={700} textAnchor="middle" fill="#ffffff">len</text>
      <rect x={X0 + LEN_W + 2} y={y} width={Math.max(bodyW - 2, 4)} height={26} rx={3} fill={body} fillOpacity={0.85} />
      <text x={X0 + LEN_W + 10} y={y + 17} fontSize={11.5} fontWeight={700} fill="#ffffff">{label}</text>
    </g>
  );
}

export default function FrameSplitViz() {
  return (
    <SceneShell
      eyebrow="transport framing"
      title="2바이트 길이 한도를 넘는 데이터는 프레임을 나눠 보낸다"
      description="주황 칸은 2바이트 길이, 파란 막대는 암호문이다. 막대의 전체 폭은 65,535바이트이고 길이 칸만 읽기 쉽게 키웠다."
      ariaLabel="Noise transport frame의 길이 prefix와 65,535, 64,511 상한, 큰 write의 분할"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 156" className="h-auto w-full" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active <= 1 ? (
            <g>
              <Frame y={30} bytes={WIRE_MAX} label={active === 0 ? "ciphertext" : `ciphertext ≤ ${fmt(WIRE_MAX)}`} />
              <text x={X0} y={20} fontSize={11.5} fontWeight={700} fill="#b45309">2 bytes</text>
              <text x={X0 + LEN_W + 4} y={20} fontSize={11.5} fill="#64748b">길이 칸이 적은 수만큼 이어짐</text>
              {active === 1 ? (
                <g>
                  {Array.from({ length: 16 }, (_, i) => (
                    <rect key={i} x={X0 + i * 18} y={78} width={15} height={18} rx={2} fill="#fef3c7" stroke="#f59e0b" />
                  ))}
                  {Array.from({ length: 16 }, (_, i) => (
                    <text key={`t${i}`} x={X0 + i * 18 + 7.5} y={91} fontSize={11} textAnchor="middle" fill="#92400e">1</text>
                  ))}
                  <text x={X0} y={116} fontSize={11.5} fill="#64748b">16 bit가 모두 1이면</text>
                  <text x={X0} y={132} fontSize={12.5} fontWeight={700} fill="#2563eb">{`2^16 − 1 = ${fmt(WIRE_MAX)} bytes`}</text>
                </g>
              ) : (
                <text x={X0} y={84} fontSize={11.5} fill="#64748b">길이 칸 = 뒤 ciphertext의 bytes 수 (big-endian)</text>
              )}
            </g>
          ) : null}
          {active === 2 ? (
            <g>
              <text x={X0} y={20} fontSize={11.5} fontWeight={700} fill="#64748b">{`wire 상한 ${fmt(WIRE_MAX)}`}</text>
              <Frame y={28} bytes={WIRE_MAX} label="ciphertext" faded />
              <text x={X0} y={78} fontSize={11.5} fontWeight={700} fill="#2563eb">{`cleartext 상한 ${fmt(FRAME_MAX)}`}</text>
              <rect x={X0 + LEN_W + 2} y={86} width={px(FRAME_MAX) - 2} height={26} rx={3} fill="#2563eb" fillOpacity={0.85} />
              <rect x={X0 + LEN_W + px(FRAME_MAX) + 1} y={86} width={Math.max(px(EXTRA) - 1, 4)} height={26} rx={1} fill="#dc2626" />
              <text x={X0 + W} y={128} fontSize={11.5} fontWeight={700} textAnchor="end" fill="#dc2626">{`여유 ${fmt(EXTRA)} (구현 선택)`}</text>
            </g>
          ) : null}
          {active === 3 ? (
            <g>
              <text x={X0} y={20} fontSize={11.5} fontWeight={700} fill="#64748b">{`(가정) write ${fmt(WRITE)} bytes`}</text>
              <Frame y={28} bytes={FRAME_MAX} label={`frame 1 · ${fmt(FRAME_MAX)}`} />
              <Frame y={66} bytes={REST} label={`frame 2 · ${fmt(REST)}`} />
              <text x={X0} y={120} fontSize={11.5} fill="#64748b">{`${fmt(FRAME_MAX)} + ${fmt(REST)} = ${fmt(WRITE)}`}</text>
              <text x={X0} y={138} fontSize={11} fill="#64748b">막대는 cleartext 양 · ciphertext는 암호화 몫만큼 더 김</text>
            </g>
          ) : null}
          {active === 4 ? (
            <g>
              {[
                { y: 18, text: "길이 > 상한", sub: "oversized frame" },
                { y: 58, text: "AEAD tag 실패", sub: "길이가 맞아도" },
                { y: 98, text: "중간에 EOF", sub: "truncated · unexpected EOF" },
              ].map((r) => (
                <g key={r.text}>
                  <rect x={X0} y={r.y} width={172} height={30} rx={6} fill="none" stroke="#b91c1c" />
                  <text x={X0 + 10} y={r.y + 13} fontSize={11.5} fontWeight={700} fill="#b91c1c">{r.text}</text>
                  <text x={X0 + 10} y={r.y + 25} fontSize={10.5} fill="#64748b">{r.sub}</text>
                  <line x1={X0 + 174} y1={r.y + 15} x2={228} y2={73} stroke="#b91c1c" />
                </g>
              ))}
              <rect x={230} y={52} width={118} height={42} rx={6} fill="#b91c1c" fillOpacity={0.1} stroke="#b91c1c" />
              <text x={289} y={70} fontSize={11.5} fontWeight={700} textAnchor="middle" fill="#b91c1c">connection 종료</text>
              <text x={289} y={86} fontSize={10.5} textAnchor="middle" fill="#64748b">plaintext 전달 없음</text>
            </g>
          ) : null}
        </svg>
      )}
    />
  );
}
