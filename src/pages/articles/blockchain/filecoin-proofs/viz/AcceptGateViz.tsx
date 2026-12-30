import SceneShell from "./SceneShell";

/**
 * 본문 대응: ModernArticle.tsx #verification-router — A = P_ok ∧ D_ok ∧ S_expected ∧ V(π,S,P).
 * 넷 중 하나라도 0이면 A = 0. 마지막 장면은 본문 interpretation의 "다른 sector order로 만든 proof".
 */
type Bit = 1 | 0 | null;

const GATES = [
  { sym: "P_ok", name: "설정·검증 키 허용", hint: "증명 종류, 매개변수, 검증 키, 버전이 모두 허용 목록에 있는가?" },
  { sym: "D_ok", name: "바이트 형식", hint: "길이와 체·군 원소의 표현 형식이 맞는가?" },
  { sym: "S_expected", name: "요청과 일치", hint: "필요한 CommD, CommR, 증명자, 섹터, 난수가 맞는가? PoSt라면 섹터 순서도 같은가?" },
  { sym: "V", name: "검증 성공", hint: "설정 P의 검증기가 증명 π와 공개 정보 S를 확인했는가?" },
] as const;

const SCENES = [
  {
    label: "넷 다 1",
    summary: "1 ∧ 1 ∧ 1 ∧ 1 = 1",
    note: "VK는 검증 키다. 검증기는 증명 바이트와 함께 원래 확인하려던 공개 입력을 검사한다. 네 조건이 모두 1일 때만 증명 기록을 승인한다. 마감 전에 체인에 포함됐는지는 별도로 확인한다.",
    bits: [1, 1, 1, 1] as const,
  },
  {
    label: "허용 목록 밖의 VK",
    summary: "0 ∧ … = 0",
    note: "증명 종류와 매개변수, 검증 키, 버전 중 하나라도 허용 목록에 없으면 첫 조건이 0이다. 이 조건과 바이트 형식 검사를 모두 통과해야 요청 내용을 대조한다.",
    bits: [0, null, null, null] as const,
  },
  {
    label: "형식 오류",
    summary: "1 ∧ 0 ∧ … = 0",
    note: "길이나 체·군 원소의 표현 형식이 맞지 않으면 원래 요청과 공개 정보를 비교하기 전에 거부한다.",
    bits: [1, 0, null, null] as const,
  },
  {
    label: "섹터 순서가 다름",
    summary: "1 ∧ 1 ∧ 0 ∧ … = 0",
    note: "다른 섹터 순서나 다른 난수를 쓴 PoSt 증명은 그 자체로 유효해도 원래 요청과 다르다. 따라서 S_expected = 0이 되어 거부한다.",
    bits: [1, 1, 0, null] as const,
  },
] as const;

function bitClass(bit: Bit) {
  if (bit === 1) return "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30";
  if (bit === 0) return "border-red-600 bg-red-50 dark:bg-red-950/30";
  return "border-dashed border-border/60 text-muted-foreground/60";
}

export default function AcceptGateViz() {
  return (
    <SceneShell
      eyebrow="증명 승인 조건"
      title="네 칸이 모두 1일 때 증명 기록을 승인한다"
      description="각 칸에 조건 하나의 결과를 표시했다. 긴 줄표(—)는 앞에서 이미 0이 나와서 승인값 A가 0으로 정해졌다는 뜻이다."
      ariaLabel="설정과 형식, 요청 일치 여부와 검증 결과를 모두 확인해 증명 승인 여부를 정하는 과정"
      scenes={SCENES}
      render={(active) => {
        const bits: readonly Bit[] = SCENES[active].bits;
        const accepted = bits.every((bit) => bit === 1);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-2 wrap-anywhere sm:grid-cols-2 xl:grid-cols-4">
              {GATES.map((gate, index) => (
                <div key={gate.sym} className={`min-w-0 rounded-lg border px-2.5 py-2 ${bitClass(bits[index])}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="font-mono text-xs font-bold">{gate.sym}</span>
                    <span className="font-mono text-lg font-bold">{bits[index] === null ? "—" : bits[index]}</span>
                  </div>
                  <p className="mt-1 break-keep text-xs font-semibold leading-5">{gate.name}</p>
                  <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{gate.hint}</p>
                </div>
              ))}
            </div>
            <div className={`mt-3 flex items-center justify-between gap-3 rounded-lg border px-3 py-2 ${accepted ? "border-emerald-600" : "border-red-600"}`}>
              <span className="text-sm font-bold">A = {accepted ? 1 : 0}</span>
              <span className={`text-sm font-semibold ${accepted ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>
                {accepted ? "✓ 증명 기록 승인" : "✕ 거부"}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
