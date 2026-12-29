import SceneShell from "./SceneShell";

/**
 * 본문 대응: #key-signing-boundary 둘째 문단과 실패 주입 표의 "UI destination과 signer byte 불일치".
 * 서명 대상은 화면의 '0.3 BTC'가 아니라 아홉 필드를 canonical digest로 묶은 intent다.
 * 글이 값을 주지 않은 필드(destination·fee·nonce 등)는 이름만 적는다.
 */
const FIELDS = ["체인", "네트워크", "자산", "받을 곳", "수량", "수수료", "거래 순서나 입력", "명령 데이터", "정책과 키 버전"] as const;
const SHOWN: Partial<Record<(typeof FIELDS)[number], string>> = { 자산: "BTC", 수량: "0.3" };

const SCENES = [
  {
    label: "금액만 본 화면",
    summary: "‘0.3 BTC’",
    note: "민지가 받을 곳까지 확인하려면 0.3 BTC 외에 어떤 항목이 더 필요할까? 금액만 읽어서는 주소를 확인할 수 없다.",
  },
  {
    label: "요청 한 건 묶기",
    summary: "아홉 항목의 요약값 D",
    note: "네트워크와 받을 곳, 수수료 등 필요한 항목을 같은 순서로 기록하고 요약값 D를 구한다. 거래에 따라 쓰지 않는 항목도 있다.",
  },
  {
    label: "두 기록 비교",
    summary: "승인한 내용과 서명 대상의 요약값이 같다",
    note: "두 쪽에서 같은 형식으로 기록해 얻은 요약값이 같다. 다음으로 업무 승인을 따로 받았는지, 한도와 장부 대조 절차가 마련됐는지 확인한다.",
  },
  {
    label: "받을 주소가 바뀐다면",
    summary: "D ≠ D′ → 서명 거절",
    note: "이번에는 서명 장치가 읽은 주소만 바꿨다. 요약값이 달라지므로 서명을 거절하고 원래 승인 기록과의 차이를 남긴다.",
  },
] as const;

function FieldGrid({ changed }: { changed: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-1">
      {FIELDS.map((field) => {
        const isChanged = changed && field === "받을 곳";
        return (
          <div
            key={field}
            className={`min-w-0 rounded-md border px-1 py-1 text-center text-[11px] leading-4 ${
              isChanged ? "border-red-600 text-red-700 dark:text-red-400" : "border-border bg-background"
            }`}
          >
            <span className="block break-words">{field}</span>
            <strong className="block font-mono">{isChanged ? "승인 ≠ 서명" : SHOWN[field] ?? "·"}</strong>
          </div>
        );
      })}
    </div>
  );
}

function Digest({ label, value, bad = false }: { label: string; value: string; bad?: boolean }) {
  return (
    <div className={`mt-2 rounded-md border px-2 py-1.5 text-center text-xs ${bad ? "border-red-600 text-red-700 dark:text-red-400" : "border-primary text-primary"}`}>
      <span className="text-muted-foreground">{label} </span>
      <strong className="font-mono">{value}</strong>
    </div>
  );
}

export default function IntentDigestViz() {
  return (
    <SceneShell
      eyebrow="서명할 거래와 승인한 요청"
      title="0.3 BTC가 같아도 받을 주소가 다르면 서명을 멈춘다"
      description="비교에 쓸 항목을 일정한 형식으로 적고 해시 함수에 넣으면 길이가 정해진 요약값이 나온다. 비트코인 사례에서는 이전 거래의 출력을 입력으로 지정한다. 다른 체인에서는 순서 번호나 명령 데이터가 필요할 수도 있다."
      ariaLabel="고객과 승인자가 확인한 내용, 서명 장치가 받은 내용을 요약해 대조하고 주소가 다르면 서명을 멈추는 예"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          return (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-background p-4 text-center">
                <span className="text-xs text-muted-foreground">출금 화면</span>
                <strong className="mt-2 block font-mono text-2xl">0.3 BTC</strong>
              </div>
              <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs leading-5 text-muted-foreground">
                확인할 항목<br />네트워크와 받을 곳, 수수료와 거래 입력, 정책과 키 버전
              </div>
            </div>
          );
        }
        if (active === 1) {
          return (
            <div className="mx-auto max-w-md">
              <FieldGrid changed={false} />
              <p className="mt-2 text-center text-xs text-muted-foreground">같은 순서로 기록해 요약값 계산</p>
              <Digest label="요청 요약값" value="D" />
            </div>
          );
        }
        const mismatch = active === 3;
        return (
          <div className="mx-auto min-w-0 max-w-md">
            <p className="mb-1 text-xs font-bold">승인한 내용과 서명 장치가 받은 항목 대조</p>
            <FieldGrid changed={mismatch} />
            <div className="grid grid-cols-2 gap-2">
              <Digest label="승인 기록" value="D" />
              <Digest label="서명 대상" value={mismatch ? "D′" : "D"} bad={mismatch} />
            </div>
            <p className={`mt-3 rounded-md border px-3 py-2 text-center text-sm font-bold ${mismatch ? "border-red-600 text-red-700 dark:text-red-400" : "border-green-600 text-green-700 dark:text-green-400"}`}>
              {mismatch ? "D ≠ D′ → 서명 거절" : "D = D → 서명 대상 일치 조건 통과"}
            </p>
          </div>
        );
      }}
    />
  );
}
