import SceneShell from "./SceneShell";

/**
 * 본문 대응: #keypair-signing — Bob의 두 key와 binding signature, Alice 쪽의 두 검사.
 * Noise 검사: Verify_pk_id(prefix || s_noise, σ) → 실패면 connection 종료.
 * 상위 dial 검사: PeerId(pk_id) = target Bob → 다르면 요청한 connection으로 release하지 않음.
 * 한 byte 변경과 다른 peer 사례는 FinishVerify의 release gate가 요구하는 세 변형입니다.
 */
type Verdict = "ok" | "fail" | "idle" | "skip";

interface Scene {
  label: string;
  summary: string;
  note: string;
  sender: string;
  staticKey: string;
  sig: string;
  idKey: string;
  noise: Verdict;
  observed: string;
  target: Verdict;
  tamper: "static" | "sig" | null;
}

const SCENES: readonly Scene[] = [
  { label: "Bob이 서명", summary: "σ = Sign(sk_id, prefix ‖ s_noise)", sender: "Bob", staticKey: "s_noise(Bob)", sig: "σ(Bob)", idKey: "pk_id(Bob)", noise: "idle", observed: "—", target: "idle", tamper: null, note: "밥은 채널을 맺을 때 Noise 고정 키로 DH 키 교환을 하고, 장기 신원 키로는 PeerId를 유지한다. 정해진 접두어에 Noise 고정 공개 키의 바이트를 붙인 뒤 신원 개인 키로 서명한다. 신원 공개 키와 서명을 핸드셰이크 메시지에 담는다." },
  { label: "Alice가 검증", summary: "v = 참 · PeerId(pk_id) = Bob", sender: "Bob", staticKey: "s_noise(Bob)", sig: "σ(Bob)", idKey: "pk_id(Bob)", noise: "ok", observed: "Bob", target: "ok", tamper: null, note: "앨리스가 받은 고정 키로 같은 입력을 만들고 신원 공개 키로 서명을 확인한다. Noise는 그 키에서 구한 PeerId와 보호된 입출력 통로를 돌려준다. 상위 계층은 이 값을 밥의 ID와 대조한다." },
  { label: "static key 한 byte 변경", summary: "Verify 실패 → 연결 종료", sender: "Bob · 값 변조(가정)", staticKey: "s_noise′ (1 byte 다름)", sig: "σ(Bob)", idKey: "pk_id(Bob)", noise: "fail", observed: "—", target: "skip", tamper: "static", note: "고정 키가 한 바이트만 달라도 서명에 들어갈 값이 달라진다. 밥의 서명이 맞지 않으면 Noise가 연결을 닫고 PeerId를 돌려주지 않는다." },
  { label: "signature 한 byte 변경", summary: "Verify 실패 → 연결 종료", sender: "Bob · 값 변조(가정)", staticKey: "s_noise(Bob)", sig: "σ′ (1 byte 다름)", idKey: "pk_id(Bob)", noise: "fail", observed: "—", target: "skip", tamper: "sig", note: "서명이 한 바이트 달라도 검증에 실패한다. 고정 키가 달랐을 때와 마찬가지로 Noise가 연결을 종료한다." },
  { label: "다른 peer의 정상 binding", summary: "Verify 통과 · PeerId ≠ Bob", sender: "다른 peer", staticKey: "s_noise(다른 peer)", sig: "σ(다른 peer)", idKey: "pk_id(다른 peer)", noise: "ok", observed: "다른 peer", target: "fail", tamper: null, note: "밥의 주소에서 다른 상대가 응답했다고 가정한다. 자신의 신원 키로 서명했으므로 Noise 검증에 성공하고 그 상대의 PeerId가 나온다. 상위 계층은 이 ID가 밥의 ID와 달라서 요청한 연결로 넘기지 않는다." },
];

function Chip({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className={`rounded-md border px-2 py-1.5 text-xs ${warn ? "border-[#b91c1c] bg-[#b91c1c]/10" : "border-border"}`}>
      <span className="block text-[11px] text-muted-foreground">{label}</span>
      <span className={`block break-words font-mono font-semibold ${warn ? "text-[#b91c1c] dark:text-[#fca5a5]" : ""}`}>{value}</span>
    </div>
  );
}

function Gate({ title, owner, verdict, okText, failText }: { title: string; owner: string; verdict: Verdict; okText: string; failText: string }) {
  const tone =
    verdict === "ok"
      ? "border-[#16a34a] text-[#15803d] dark:text-[#86efac]"
      : verdict === "fail"
        ? "border-[#b91c1c] bg-[#b91c1c]/10 text-[#b91c1c] dark:text-[#fca5a5]"
        : "border-dashed border-border text-muted-foreground";
  return (
    <div className={`rounded-lg border px-3 py-2 ${tone}`}>
      <span className="block text-[11px] text-muted-foreground">{owner}</span>
      <span className="block text-xs font-semibold text-foreground sm:text-sm">{title}</span>
      <span className="mt-1 block text-xs font-bold">{verdict === "ok" ? okText : verdict === "fail" ? failText : verdict === "skip" ? "도달 안 함 · 연결이 이미 끝남" : "아직 검사 전"}</span>
    </div>
  );
}

export default function BindingCheckViz() {
  return (
    <SceneShell
      eyebrow="identity binding"
      title="서명 확인과 상대 ID 대조에서 각각 무엇을 걸러 낼까?"
      description="앨리스가 밥에게 연결을 시도했다. 왼쪽은 받은 값이고 오른쪽은 두 가지 검사다. sk_id와 pk_id는 신원 키 쌍, s_noise는 Noise 고정 공개 키, σ는 두 키의 관계를 증명하는 서명이다."
      ariaLabel="Noise static key와 PeerId binding을 검사하는 두 단계와 실패 사례"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        const released = s.noise === "ok" && s.target === "ok";
        return (
          <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-bold text-muted-foreground">Alice가 받은 값 · 응답자 {s.sender}</p>
              <Chip label="관측한 Noise static key" value={s.staticKey} warn={s.tamper === "static"} />
              <Chip label="payload · identity public key" value={s.idKey} />
              <Chip label="payload · signature" value={s.sig} warn={s.tamper === "sig"} />
            </div>
            <div className="min-w-0 space-y-1.5">
              <Gate title="Verify(pk_id, prefix ‖ s_noise, σ)" owner="① Noise" verdict={s.noise} okText="통과 → PeerId 유도" failText="실패 → connection 종료" />
              <div className="rounded-md bg-muted/40 px-3 py-1.5 text-xs">
                observed PeerId: <span className="font-mono font-bold">{s.observed}</span>
              </div>
              <Gate title="observed PeerId = target Bob ?" owner="② 상위 dial owner" verdict={s.target} okText="같음" failText="다름 → release 안 함" />
              <p className={`text-xs font-bold ${released ? "text-[#15803d] dark:text-[#86efac]" : "text-muted-foreground"}`}>
                {released ? "결과: Bob의 secure channel로 release" : s.noise === "idle" ? "결과: 아직 없음" : s.noise === "fail" ? "결과: connection 종료" : "결과: Bob의 connection으로 쓰지 않음"}
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
