import SceneShell from "./SceneShell";

// #sequence-state에서 B가 끝나도 A와 A₂의 상태와 마스크는 그대로 남는다.
type Slot = { seq: string; grammar: "G₁" | "G₂"; state: string } | null;
const A = { seq: "A", grammar: "G₁", state: "도구 이름" } as const;
const A2 = { seq: "A₂", grammar: "G₁", state: "도시 이름" } as const;
const B = { seq: "B", grammar: "G₂", state: "결제 금액" } as const;
const C = { seq: "C", grammar: "G₁", state: "처음" } as const;

const SCENES = [
  {
    label: "같은 문법을 함께 읽는다",
    summary: "A와 A₂는 G₁, B는 G₂",
    note: "A와 A₂는 날씨 조회나 검색을 요청하고 B는 결제나 환불을 요청한다(가정). A와 A₂는 컴파일한 문법 G₁을 함께 읽을 수 있다. 허용하는 도구가 다른 B는 G₂를 쓴다.",
  },
  {
    label: "어디까지 썼을까?",
    summary: "A는 도구 이름, A₂는 도시 이름",
    note: "지금까지 쓴 내용에 따라 달라지는 진행 위치가 매처 상태다. A₂는 이미 weather를 골라 city 값을 쓰는 중이다(가정). 같은 G₁을 읽는 A는 아직 도구 이름을 골라야 하니 다음에 허용할 토큰도 다르다.",
  },
  {
    label: "다음 토큰을 고를 때",
    summary: "각자 만든 마스크로 후보를 가린다",
    note: "엔진은 매번 각 시퀀스의 상태를 읽어 그 시퀀스에 쓸 마스크를 만든다. A의 마스크로 B의 토큰별 점수인 로짓을 가리면 결제 금액 자리에 엉뚱한 후보가 남을 수 있다.",
  },
  {
    label: "B의 처리가 끝나면",
    summary: "B의 상태와 마스크 공간만 회수",
    note: "B가 끝나거나 취소되면 B의 매처 상태와 마스크를 보관한 공간을 회수한다. 오류로 B를 중단할 때도 마찬가지다. A와 A₂는 각자 쓰던 자리에서 이어 간다.",
  },
  {
    label: "빈자리에 C가 들어온다",
    summary: "G₁을 읽고 처음부터 시작",
    note: "날씨 조회와 검색을 허용하는 C가 들어왔다고 하자(가정). 캐시에 저장한 G₁을 다시 쓸 수 있어도 C의 진행 위치는 처음으로 정하고 마스크도 새로 만든다.",
  },
] as const;

export default function BatchStateViz() {
  return (
    <SceneShell
      eyebrow="한 묶음 안에서 바뀌는 요청"
      title="B가 떠난 자리에 C가 들어오면 무엇이 바뀔까?"
      description="위쪽에는 읽기 전용 문법 두 개가 있다. 아래 세 줄은 서버가 한꺼번에 처리하는 출력 세 개의 자리다. A₂와 C는 예로 든 요청이다(가정)."
      ariaLabel="문법은 함께 읽고 진행 위치와 마스크는 각 출력마다 따로 관리하는 연속 배칭의 예"
      scenes={SCENES}
      render={(active) => {
        const slots: Slot[] = [A, A2, active < 3 ? B : active === 3 ? null : C];
        return (
          <div className="min-w-0 text-center text-xs leading-5 sm:text-sm">
            <div className="grid grid-cols-2 gap-2">
              {(["G₁", "G₂"] as const).map((g) => {
                const users = slots.filter((slot) => slot?.grammar === g).map((slot) => slot?.seq);
                return (
                  <div key={g} className={`min-w-0 rounded-md border px-1 py-1.5 ${users.length ? "border-primary/60" : "border-dashed"}`}>
                    <p className="font-semibold">{g}</p>
                    <p>{g === "G₁" ? <>weather /<wbr /> search</> : <>payment /<wbr /> refund</>}</p>
                    <p className="text-muted-foreground">{users.length ? users.join(", ") : "사용자 없음"}</p>
                  </div>
                );
              })}
            </div>
            <p className="my-2 text-muted-foreground" aria-hidden>↓ 읽기 전용</p>
            <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-y-2 sm:grid-cols-[5rem_repeat(2,minmax(0,1fr))]">
              <span>시퀀스</span>
              <span>진행 위치</span>
              <span>마스크 적용</span>
              {slots.map((slot, index) => (
                <div
                  key={index}
                  className={`col-span-3 grid min-h-14 min-w-0 grid-cols-subgrid items-center rounded-md border py-1.5 ${
                    slot === null ? "border-dashed border-red-600/70" : slot.seq === "C" ? "border-emerald-600" : "border-border"
                  }`}
                >
                  {slot === null ? (
                    <>
                      <span className="font-semibold text-red-700 dark:text-red-400">빈자리</span>
                      <span>B 상태 회수</span>
                      <span>B 마스크<br />공간 회수</span>
                    </>
                  ) : (
                    <>
                      <span className="font-semibold">{slot.seq}<br /><span className="font-normal text-muted-foreground">{slot.grammar}</span></span>
                      <span>{active >= 1 ? slot.state : "·"}</span>
                      <span className="font-semibold text-primary">
                        {active >= 2 ? <>{slot.seq} 전용<br />→ {slot.seq} 로짓</> : "·"}
                      </span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
