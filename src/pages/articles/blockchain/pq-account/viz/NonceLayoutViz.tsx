import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #names — nonce = 상위 192비트 key | 하위 64비트 sequence.
 * 192 + 64 = 256비트. 본문의 7→8은 key=0의 sequence 변화이므로 nonce 값 자체도 7→8로 읽힌다.
 */
const KEY_BITS = 192;
const SEQ_BITS = 64;
const TOTAL_BITS = KEY_BITS + SEQ_BITS;

const ROWS = [
  { name: "요청에 적힌 nonce", key: "0", seq: "7", tone: "#2563eb" },
  { name: "검증 뒤 이 key의 다음 값", key: "0", seq: "8", tone: "#16a34a" },
] as const;

export default function NonceLayoutViz() {
  const keyWidth = `${(KEY_BITS / TOTAL_BITS) * 100}%`;
  const seqWidth = `${(SEQ_BITS / TOTAL_BITS) * 100}%`;
  return (
    <VizFrame
      eyebrow="nonce 한 칸의 구조"
      title="nonce에서 어느 부분이 7에서 8로 바뀔까?"
      description={`같은 요청을 다시 쓰지 못하게 하는 값이 nonce다. 전체 ${TOTAL_BITS}비트 중 key가 ${KEY_BITS}비트, 순번이 ${SEQ_BITS}비트다. 각 칸의 너비는 비트 수에 비례한다.`}
      documentFlow
    >
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="font-medium">상위 {KEY_BITS}비트 · key</span>
          <span className="font-medium">하위 {SEQ_BITS}비트 · sequence</span>
        </div>
        {ROWS.map((row) => (
          <div key={row.name} className="min-w-0">
            <p className="mb-1 text-xs font-semibold">{row.name}</p>
            <div className="flex h-10 overflow-hidden rounded-md border border-border font-mono text-sm">
              <div className="flex items-center justify-center border-r border-border bg-muted/40" style={{ width: keyWidth }}>
                key = {row.key}
              </div>
              <div className="flex items-center justify-center font-bold text-white" style={{ width: seqWidth, backgroundColor: row.tone }}>
                {row.seq}
              </div>
            </div>
          </div>
        ))}
        <p className="text-xs leading-5 text-muted-foreground">
          key가 0이면 상위 칸이 모두 0이므로 nonce 값이 곧 순번(sequence)이다. 이때 nonce 7인 요청이 검증을 통과하면 같은 key의 다음 순번은 8이다. 계정과 key마다 순번을 따로 센다.
        </p>
      </div>
    </VizFrame>
  );
}
