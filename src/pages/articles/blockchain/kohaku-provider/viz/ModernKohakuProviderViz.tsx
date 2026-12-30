import SceneShell from "./KohakuSceneShell";
import ReadComparisonViz from "./ReadComparisonViz";

const STEPS = [
  {
    label: "활동 기록",
    summary: "블록 17 한 건",
    note: "시험용 체인의 블록 17에서 조건에 맞는 로그 한 건을 읽는다고 하자. 두 줄은 같은 요청을 서로 다른 설정에서 읽은 예다.",
  },
  {
    label: "공통 호출",
    summary: "시작 17 · 끝 17",
    note: "앱이 getLogs에 시작과 끝이 모두 17인 조건을 넘긴다. logs-17은 두 기록을 나란히 보기 위해 붙인 이름이다.",
  },
  {
    label: "준비 확인",
    summary: "초기 동기화",
    note: "요청을 받기 전에 제공자가 준비돼 있어야 한다. Helios를 처음 연결할 때 실행 노드의 주소가 필요하며 초기 동기화가 끝나야 한다.",
  },
  {
    label: "첫째 기록",
    summary: "Helios",
    note: "기본 경로에서는 Helios가 로그 조회를 받는다. 소스의 주석은 최근 8,191개 블록 안에서만 가능하며 느릴 수 있다고 설명한다.",
  },
  {
    label: "둘째 기록",
    summary: "실행 RPC",
    note: "다른 설정에서 실행 노드가 로그에 직접 답한 사례다. 잔액을 비롯한 다른 조회는 이 사례에서도 Helios가 맡는다.",
  },
  {
    label: "숫자 변환",
    summary: "0x11 → 17n",
    note: "어느 쪽에서 왔든 같은 변환 함수가 블록 번호를 큰 정수로 바꾼다. 두 로그에 들어 있던 0x11이 모두 17n이 된다.",
  },
  {
    label: "출처 확인",
    summary: "같은 값과 다른 출처",
    note: "앱에는 두 경우 모두 블록 17이 보인다. 로그를 담은 배열에는 응답한 곳이 적히지 않으므로 별도의 호출 기록이 필요하다.",
  },
] as const;

const LANES = [
  ["첫째", "Helios", "0x11"],
  ["둘째", "실행 RPC", "0x11"],
] as const;

export function KohakuProviderTraceViz() {
  return (
    <SceneShell
      overview
      eyebrow="활동 기록 한 건 · 가정"
      title="같은 조회를 두 번 따라간다"
      description="앱에서 아래로 읽는다. 가운데 두 줄은 서로 다른 설정에서 관찰한 기록이다."
      ariaLabel="블록 17의 로그를 읽은 두 경로와 화면의 블록 번호"
      scenes={STEPS}
      render={(active) => (
        <div data-kohaku-provider-scene={active} className="text-center text-sm leading-5 [overflow-wrap:anywhere]">
          <div className={active <= 1 ? "rounded-lg border border-primary bg-primary/5 p-2" : "rounded-lg border border-border p-2"}>
            <strong>앱의 요청 · logs-17</strong>
            <p className="text-xs">블록 17의 로그 조회</p>
          </div>
          <div className={active === 2 ? "py-1 font-bold text-primary" : "py-1 text-muted-foreground"}>
            ↓ 준비를 마친 제공자
          </div>
          <div className="grid gap-2">
            {LANES.map(([row, responder, value], index) => {
              const current = active === index + 3 || active === 6;
              return (
                <div
                  key={row}
                  className={`grid grid-cols-[3rem_minmax(0,1fr)_1.5rem_4rem] items-center rounded-lg border p-2 ${current ? "border-primary bg-primary/5" : "border-border"}`}
                >
                  <span className="text-xs">{row}</span>
                  <strong>{responder}</strong>
                  <span aria-hidden="true">→</span>
                  <code>{value}</code>
                </div>
              );
            })}
          </div>
          <div className={active === 5 ? "py-1 font-bold text-primary" : "py-1 text-muted-foreground"}>↓ 숫자 변환 · 17n</div>
          <div className={active === 6 ? "rounded-lg border border-primary bg-primary/5 p-2" : "rounded-lg border border-border p-2"}>
            <strong>두 화면 모두 블록 17</strong>
          </div>
        </div>
      )}
    />
  );
}

export function KohakuSignerBoundaryViz() {
  return (
    <ReadComparisonViz
      caption="블록 17의 로그를 읽는 화면에 어떤 역할이 필요할까?"
      headings={["역할", "이번 조회에서 쓰는가?"]}
      rows={[
        ["기록 조회 · EthereumProvider", "getLogs", "로그 목록을 받음"],
        ["서명 · TxSigner", "별도 승인 영역", "이번 조회에 쓰지 않음"],
      ]}
    />
  );
}
