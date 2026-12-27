import SceneShell from "./SceneShell";

/**
 * 본문 대응: #handshake "Packet-number space를 나누는 이유".
 * Initial · Handshake · Application Data가 서로 다른 번호 장부를 가진다.
 * Initial packet 2와 Handshake packet 2는 같은 숫자지만 다른 항목.
 * 0-RTT와 1-RTT는 Application Data 장부를 공유한다.
 * 장부마다 PN 0–2를 적은 것은 예시(가정)다.
 */
const LEDGERS = [
  { name: "Initial", key: "Initial key", detail: "공개 salt + client DCID" },
  { name: "Handshake", key: "Handshake key", detail: "TLS handshake secret" },
  { name: "Application Data", key: "0‑RTT · 1‑RTT key", detail: "0‑RTT는 재연결 때만" },
] as const;

const NUMBERS = [0, 1, 2] as const;

const SCENES = [
  {
    label: "Initial 단계의 번호",
    summary: "Initial key만 있음",
    note: "ClientHello와 ServerHello를 실은 Initial 패킷은 Initial 번호 공간에서 센다. 아직 Handshake 키가 없다. Initial 키의 입력인 버전별 salt와 클라이언트가 고른 목적지 연결 ID는 공개된 값이다.",
  },
  {
    label: "Handshake 번호는 따로 센다",
    summary: "Initial 2 ≠ Handshake 2",
    note: "인증서와 Finished를 담은 Handshake 패킷은 독립된 번호 공간을 쓴다. Initial의 2번과 Handshake의 2번은 별개의 패킷이다. 숫자와 번호 공간을 같이 읽어야 패킷을 식별할 수 있다.",
  },
  {
    label: "0-RTT와 1-RTT는 번호를 함께 쓴다",
    summary: "Application Data 장부 1개",
    note: "1-RTT 패킷과 재연결 때 쓰는 0-RTT 패킷은 Application Data의 번호 공간을 공유한다. 이 글의 예시는 새 연결이라 여기에 1-RTT 패킷만 있다.",
  },
] as const;

const COLOR = ["#64748b", "#d97706", "#059669"] as const;

export default function PacketNumberSpaceViz() {
  return (
    <SceneShell
      eyebrow="Packet-number space"
      title="패킷 번호를 세 공간에서 따로 센다"
      description="세로 칸 하나가 독립된 패킷 번호 공간 하나다. PN 0·1·2는 같은 번호가 다른 칸에 다시 나타날 수 있음을 보여 주는 예다."
      ariaLabel="Initial, Handshake, Application Data 세 packet-number space와 같은 번호 2의 구분"
      scenes={SCENES}
      render={(active) => (
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {LEDGERS.map((ledger, index) => {
            const on = index === active;
            const color = COLOR[index];
            const markTwo = active === 1 && index <= 1;
            return (
              <div
                key={ledger.name}
                className={`min-w-0 rounded-lg border px-2 py-3 transition-opacity duration-200 motion-reduce:transition-none sm:px-3 ${on || markTwo ? "opacity-100" : "opacity-35"}`}
                style={{ borderColor: color }}
              >
                <p className="text-xs font-bold leading-5 sm:text-sm" style={{ color }}>
                  {ledger.name}
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-4 sm:text-xs">{ledger.key}</p>
                <p className="text-[11px] leading-4 text-muted-foreground sm:text-xs">{ledger.detail}</p>
                <div className="mt-3 space-y-1.5">
                  {NUMBERS.map((pn) => {
                    const highlight = markTwo && pn === 2;
                    return (
                      <div
                        key={pn}
                        className={`rounded-md border px-2 py-1 font-mono text-xs ${highlight ? "font-bold" : "border-border/70"}`}
                        style={highlight ? { borderColor: color, color } : undefined}
                      >
                        PN {pn}
                        {highlight ? " ←" : ""}
                      </div>
                    );
                  })}
                </div>
                {index === 2 && (
                  <div className="mt-3 grid grid-cols-1 gap-1 text-center text-[11px] leading-4 sm:grid-cols-2">
                    <span className={`rounded border border-dashed px-1 py-0.5 ${active === 2 ? "border-[#059669]" : "border-border/60"}`}>0‑RTT</span>
                    <span className={`rounded border px-1 py-0.5 ${active === 2 ? "border-[#059669] font-bold" : "border-border/60"}`}>1‑RTT</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    />
  );
}
