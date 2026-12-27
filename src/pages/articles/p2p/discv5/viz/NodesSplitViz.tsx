import SceneShell from "./SceneShell";

/**
 * 본문 대응: #findnode — 최악의 ENR 16개 × 300 B = 4800 B > 1280 B.
 * Overhead를 0으로 둔 하한(글의 가정): 한 packet에 300 B record 4개(1200 B, 5개면 1500 B) → 4 packets.
 * 수신: request ID가 R₁인지, expected = min(total, local cap 5), 중복은 한 번만, timeout이면 partial.
 * 도착 순서와 다른 요청의 패킷, 기록 중복과 누락은 예시다.
 */
const RECORDS = 16;
const RECORD_B = 300;
const PACKET_B = 1280;
const ALL_B = RECORDS * RECORD_B;
const PER_PACKET = Math.floor(PACKET_B / RECORD_B);
const PACKETS = Math.ceil(ALL_B / PACKET_B);
const LOCAL_CAP = 5;
const CLAIMED_TOTAL = 200;

const SCENES = [
  {
    label: "패킷 하나의 상한",
    summary: `${RECORDS} × ${RECORD_B} B = ${ALL_B} B > ${PACKET_B} B`,
    note: "한 칸은 최대 크기 300바이트인 ENR 하나다. 16개면 기록만 4800바이트로, 헤더와 GCM 태그를 더하기 전부터 상한 1280바이트의 3.75배다.",
  },
  {
    label: "여러 패킷으로 나누기",
    summary: `overhead 0 가정 → 최소 ${PACKETS} packets`,
    note: "부가 정보가 없다고 가정하면 300바이트 기록이 한 패킷에 4개(1200바이트) 들어간다. 5개(1500바이트)는 넘친다. 최소 4개로 나뉘므로 이 예시의 total은 4다. 실제로는 헤더와 RLP, 요청 ID, 태그가 더 붙는다. Geth v1.17.8은 기록에 1000바이트를 배정하므로 더 많은 패킷이 필요할 수 있다.",
  },
  {
    label: "섞여서 도착",
    summary: "도착 순서가 아니라 R₁과 total로 묶음",
    note: "UDP에서는 3번 패킷이 먼저 올 수도 있다. Alice는 요청 ID가 R₁인 패킷만 모은다. 다른 탐색의 패킷이나 뒤늦게 도착한 이전 응답은 뺀다. 도착 순서와 이전 요청 R₀는 예시다.",
  },
  {
    label: "같은 ENR가 또 오면",
    summary: "후보표에는 한 번만",
    note: "여러 NODES에 같은 기록이 있어도 이미 본 노드 ID는 한 번만 넣는다. 예를 들어 4번 패킷에 16번 대신 6번 기록이 다시 실리면 패킷은 4개 다 와도 후보는 15개다.",
  },
  {
    label: "일부만 받은 뒤 기한 만료",
    summary: "받은 3 / total 4 → partial",
    note: "2번 패킷이 오지 않았다고 가정하자. 수신 수가 total에 이르기 전에 기한이 지난다. Alice는 일부만 받았다는 사실도 기록한다.",
  },
  {
    label: "total을 크게 적어 오면",
    summary: `min(${CLAIMED_TOTAL}, ${LOCAL_CAP}) = ${Math.min(CLAIMED_TOTAL, LOCAL_CAP)}`,
    note: "첫 응답의 total이 200이어도 자체 상한과 비교해 작은 쪽까지만 기다린다. 5는 Geth v1.17.8에서 정한 상한이다. 규격에서 모든 구현에 5를 요구하지는 않는다.",
  },
] as const;

const INK = "#334155";
const MUTED = "#64748b";
const LINE = "#cbd5e1";
const REC = "#0f766e";
const CAP = "#b45309";
const FAIL = "#dc2626";
const OK = "#16a34a";
const DUP = "#7c3aed";

type Arrival = { packet: number | null; missing?: boolean };
const ARRIVALS: readonly Arrival[] = [{ packet: 3 }, { packet: 1 }, { packet: null }, { packet: 4 }, { packet: 2 }];

const recordsOf = (packet: number, dup: boolean) =>
  Array.from({ length: PER_PACKET }, (_, k) => (dup && packet === 4 && k === PER_PACKET - 1 ? 6 : (packet - 1) * PER_PACKET + k + 1));

export default function NodesSplitViz() {
  return (
    <SceneShell
      eyebrow="NODES 분할과 수신"
      title="여러 NODES를 요청 ID와 total로 묶는다"
      description="한 칸이 300바이트짜리 ENR 하나다. 처음 두 장면의 길이는 바이트 수에 비례한다. 도착 순서와 다른 요청의 패킷, 중복과 누락은 설명을 위한 가정이다."
      ariaLabel="ENR 16개를 NODES packet 여러 개로 나누고 순서가 섞인 채 받아 합치는 과정"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          const scale = 340 / ALL_B;
          const capX = 10 + PACKET_B * scale;
          return (
            <svg viewBox="0 0 360 210" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[0].label}: ${SCENES[0].summary}`}>
              {Array.from({ length: RECORDS }, (_, i) => (
                <g key={i}>
                  <rect x={10 + i * RECORD_B * scale} y={70} width={RECORD_B * scale - 2} height={30} rx={2} fill={(i + 1) * RECORD_B > PACKET_B ? "#fee2e2" : "#ccfbf1"} stroke={(i + 1) * RECORD_B > PACKET_B ? FAIL : REC} strokeWidth={1} />
                  <text x={10 + i * RECORD_B * scale + (RECORD_B * scale - 2) / 2} y={89} textAnchor="middle" fontSize={8.5} fill={INK}>{i + 1}</text>
                </g>
              ))}
              <line x1={capX} x2={capX} y1={50} y2={118} stroke={CAP} strokeWidth={1.25} />
              <text x={capX} y={44} textAnchor="middle" fontSize={10} fontWeight={700} fill={CAP}>1280 B 상한</text>
              <text x={350} y={124} textAnchor="end" fontSize={10} fontWeight={700} fill={INK}>{`${ALL_B} B`}</text>
              <text x={180} y={156} textAnchor="middle" fontSize={10.5} fill={INK}>{`${ALL_B} ÷ ${PACKET_B} = ${(ALL_B / PACKET_B).toFixed(2)}배`}</text>
              <text x={180} y={178} textAnchor="middle" fontSize={10} fill={MUTED}>header·GCM tag는 아직 더하지 않음</text>
            </svg>
          );
        }
        if (active === 1) {
          const scale = 236 / PACKET_B;
          return (
            <svg viewBox="0 0 360 210" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[1].label}: ${SCENES[1].summary}`}>
              {Array.from({ length: PACKETS }, (_, p) => {
                const y = 22 + p * 38;
                return (
                  <g key={p}>
                    <text x={10} y={y + 18} fontSize={10} fontWeight={700} fill={INK}>{`packet ${p + 1}`}</text>
                    <rect x={64} y={y} width={PACKET_B * scale} height={26} rx={3} fill="#ffffff" stroke={CAP} strokeWidth={1} />
                    {recordsOf(p + 1, false).map((r, k) => (
                      <g key={r}>
                        <rect x={65 + k * RECORD_B * scale} y={y + 2} width={RECORD_B * scale - 2} height={22} rx={2} fill="#ccfbf1" stroke={REC} strokeWidth={1} />
                        <text x={65 + k * RECORD_B * scale + (RECORD_B * scale - 2) / 2} y={y + 17} textAnchor="middle" fontSize={8.5} fill={INK}>{r}</text>
                      </g>
                    ))}
                    <text x={64 + PACKET_B * scale + 6} y={y + 17} fontSize={9} fill={MUTED}>total 4</text>
                  </g>
                );
              })}
              <text x={180} y={182} textAnchor="middle" fontSize={10} fill={INK}>{`${PER_PACKET} × ${RECORD_B} = ${PER_PACKET * RECORD_B} B ≤ ${PACKET_B} B · 5개면 ${(PER_PACKET + 1) * RECORD_B} B`}</text>
              <text x={180} y={200} textAnchor="middle" fontSize={9.5} fill={MUTED}>overhead 0인 하한 · 실제로는 더 필요할 수 있음</text>
            </svg>
          );
        }
        if (active === 5) {
          return (
            <svg viewBox="0 0 360 210" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[5].label}: ${SCENES[5].summary}`}>
              <text x={10} y={50} fontSize={10} fontWeight={700} fill={INK}>첫 response의 total</text>
              <text x={350} y={50} textAnchor="end" fontSize={12} fontWeight={700} fill={FAIL}>{CLAIMED_TOTAL}</text>
              <text x={10} y={84} fontSize={10} fontWeight={700} fill={INK}>local 상한 (geth v1.17.8)</text>
              <text x={350} y={84} textAnchor="end" fontSize={12} fontWeight={700} fill={CAP}>{LOCAL_CAP}</text>
              <line x1={10} x2={350} y1={100} y2={100} stroke={LINE} strokeWidth={1} />
              <text x={10} y={128} fontSize={10.5} fontWeight={700} fill={OK}>기다릴 packet 수</text>
              <text x={350} y={128} textAnchor="end" fontSize={12} fontFamily="monospace" fontWeight={700} fill={OK}>{`min(${CLAIMED_TOTAL}, ${LOCAL_CAP}) = ${Math.min(CLAIMED_TOTAL, LOCAL_CAP)}`}</text>
              {Array.from({ length: LOCAL_CAP }, (_, i) => (
                <rect key={i} x={10 + i * 30} y={146} width={24} height={20} rx={3} fill="#dcfce7" stroke={OK} strokeWidth={1} />
              ))}
              <text x={164} y={160} fontSize={9.5} fill={MUTED}>이만큼만 상태를 만듦</text>
              <text x={180} y={196} textAnchor="middle" fontSize={9.5} fill={MUTED}>받은 ENR마다 요청 거리는 따로 다시 계산</text>
            </svg>
          );
        }
        const dup = active === 3;
        const lost = active === 4;
        const rows = ARRIVALS.map((a) => (lost && a.packet === 2 ? { ...a, missing: true } : a));
        const received = rows.filter((a) => a.packet !== null && !a.missing).length;
        // 받은 기록을 노드 번호로 모아 중복을 한 번만 센다.
        const unique = new Set(
          rows.flatMap((a) => (a.packet !== null && !a.missing ? recordsOf(a.packet, dup) : [])),
        ).size;
        return (
          <svg viewBox="0 0 360 210" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={10} y={14} fontSize={9.5} fontWeight={700} fill={MUTED}>도착 순서 ↓</text>
            {rows.map((a, i) => {
              const y = 22 + i * 30;
              if (a.packet === null) {
                return (
                  <g key={i}>
                    <rect x={10} y={y} width={196} height={24} rx={3} fill="#fee2e2" stroke={FAIL} strokeWidth={1} strokeDasharray="3 2" />
                    <text x={18} y={y + 16} fontSize={9.5} fill={INK}>request ID R₀ · 다른 요청</text>
                    <text x={214} y={y + 16} fontSize={9.5} fontWeight={700} fill={FAIL}>R₁ 아님 → 버림</text>
                  </g>
                );
              }
              if (a.missing) {
                return (
                  <g key={i}>
                    <rect x={10} y={y} width={196} height={24} rx={3} fill="none" stroke={LINE} strokeWidth={1} strokeDasharray="3 3" />
                    <text x={18} y={y + 16} fontSize={9.5} fill={MUTED}>{`packet ${a.packet} · 오지 않음`}</text>
                    <text x={214} y={y + 16} fontSize={9.5} fontWeight={700} fill={CAP}>timeout</text>
                  </g>
                );
              }
              return (
                <g key={i}>
                  <rect x={10} y={y} width={196} height={24} rx={3} fill="#ffffff" stroke={LINE} strokeWidth={1} />
                  <text x={18} y={y + 16} fontSize={9.5} fill={INK}>{`R₁ · #${a.packet}`}</text>
                  {recordsOf(a.packet, dup).map((r, k) => {
                    const isDup = dup && a.packet === 4 && k === PER_PACKET - 1;
                    return (
                      <g key={k}>
                        <rect x={80 + k * 31} y={y + 3} width={27} height={18} rx={2} fill={isDup ? "#ede9fe" : "#ccfbf1"} stroke={isDup ? DUP : REC} strokeWidth={1} />
                        <text x={93.5 + k * 31} y={y + 16} textAnchor="middle" fontSize={8.5} fill={INK}>{r}</text>
                      </g>
                    );
                  })}
                  <text x={214} y={y + 16} fontSize={9.5} fontWeight={700} fill={a.packet === 4 && dup ? DUP : OK}>
                    {a.packet === 4 && dup ? "6은 이미 있음" : "받음"}
                  </text>
                </g>
              );
            })}
            <line x1={10} x2={350} y1={176} y2={176} stroke={LINE} strokeWidth={1} />
            <text x={10} y={196} fontSize={10.5} fontWeight={700} fill={lost ? CAP : INK}>
              {lost
                ? `R₁ packet 받은 수 ${received} / total ${PACKETS} → partial`
                : `R₁ packet 받은 수 ${received} / total ${PACKETS} → 완료`}
            </text>
            <text x={350} y={196} textAnchor="end" fontSize={10.5} fontWeight={700} fill={dup ? DUP : lost ? CAP : INK}>
              {`후보 ENR ${unique}개`}
            </text>
          </svg>
        );
      }}
    />
  );
}
