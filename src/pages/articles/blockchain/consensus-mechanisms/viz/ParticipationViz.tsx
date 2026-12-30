import type { ReactNode } from "react";
import VizFrame from "@/components/viz/VizFrame";

const PEOPLE = [
  { name: "A", share: 10 },
  { name: "B", share: 20 },
  { name: "C", share: 30 },
  { name: "D", share: 40 },
] as const;

// 한 칸은 전체 100 중 10이다. 막대 길이는 이름 수와 무관하다.
export function ShareBars({ probability = false }: { probability?: boolean }) {
  return (
    <ol className="space-y-4">
      {PEOPLE.map(({ name, share }) => (
        <li key={name} className="grid min-w-0 grid-cols-[auto_1fr] items-center gap-2">
          <strong>{name}</strong>
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap justify-between gap-x-2 text-sm tabular-nums">
              <span>{probability ? "지분" : "자원"} {share}</span>
              <strong className="min-w-0 [overflow-wrap:anywhere]">{probability ? <>P(select)=<wbr />{(share / 100).toFixed(2)}</> : share + "%"}</strong>
            </div>
            <div className="grid h-4 grid-cols-10 gap-px" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className={i < share / 10 ? "bg-primary" : "bg-border"} />
              ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Path({ stages }: { stages: readonly (readonly [string, string])[] }) {
  return (
    <ol className="min-w-0">
      {stages.map(([step, result], index) => (
        <li key={step}>
          {index > 0 && <span aria-hidden="true" className="my-1 block pl-2 text-primary">↓</span>}
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-l border-primary pl-3">
            <strong className="text-sm">{step}</strong>
            <span className="text-sm tabular-nums">{result}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Pair({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">{children}</div>;
}

export function DecisionOrderViz() {
  return (
    <VizFrame
      eyebrow="후보를 고르는 순서"
      title="송금이 맞아도 그 기록을 확정할지는 따로 판단한다"
      note="새 정보가 도착하면 지금 따를 기록도 바뀔 수 있다."
    >
      <Path stages={[
        ["참여 기준", "각자의 계산 능력이나 지분"],
        ["내용 검사", "서명과 잔액, 앞선 기록"],
        ["현재 선택", "유효한 후보 중 따를 기록"],
        ["확정 근거", "추가 작업량이나 지분 투표 결과"],
      ]} />
    </VizFrame>
  );
}

export function ResourceShareViz() {
  return (
    <VizFrame
      eyebrow="네 사람의 자원 (가정)"
      title="한 칸이 10이면 A부터 D까지 합쳐 열 칸이다"
      description="네 막대의 기준은 모두 100이다. 색을 채운 칸을 더하면 전체 자원이 된다."
      note="장부에 적힌 잔액 100은 따로 계산한다. 네 사람의 자원과는 단위가 다르다."
    >
      <ShareBars />
      <div className="mt-5 border-t border-border pt-3 text-center font-semibold tabular-nums">10 + 20 + 30 + 40 = 100</div>
    </VizFrame>
  );
}

export function CandidateCheckViz() {
  return (
    <VizFrame
      eyebrow="송금 뒤 잔액 대조"
      title="100에서 10을 보내면 90이 남는다"
      description="수수료는 없다고 하자. D의 몫이 40이어도 검사할 뺄셈은 같다."
    >
      <Pair>
        <Path stages={[
          ["후보 X", "잔액 90"],
          ["다시 계산", "100 − 10 = 90"],
          ["일치", "비교 대상으로 남김"],
        ]} />
        <Path stages={[
          ["다른 후보", "잔액 120"],
          ["다시 계산", "100 − 10 = 90"],
          ["불일치", "비교에서 제외"],
        ]} />
      </Pair>
    </VizFrame>
  );
}

function SplitBar({ label, a, rest }: { label: string; a: number; rest: number }) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm">
        <strong>{label}</strong>
        <span className="tabular-nums">A {a} · 나머지 세 명 {rest}</span>
      </div>
      <div className="grid h-5" style={{ gridTemplateColumns: a + "fr " + rest + "fr" }} aria-hidden="true">
        <span className="bg-primary" />
        <span className="border border-muted-foreground" />
      </div>
    </div>
  );
}

export function NameCountViz() {
  return (
    <VizFrame
      eyebrow="이름 수와 자원 비율 (가정)"
      title="A가 쓰는 이름은 100개여도 A의 자원은 전체의 10%다"
      description="색을 채운 쪽이 A다. 위에서는 이름 100개와 3개를 더한 103개를, 아래에서는 자원 100을 기준으로 나눈다."
    >
      <div className="space-y-6">
        <SplitBar label="이름 수" a={100} rest={3} />
        <SplitBar label="자원" a={10} rest={90} />
      </div>
    </VizFrame>
  );
}

export function ResourceKindViz() {
  return (
    <VizFrame
      eyebrow="참여 기준"
      title="A의 몫 10%를 정할 때 무엇을 셀까?"
      note="두 방식에서 비율만 비교한다. 계산 능력과 지분의 가격까지 같다고 가정하지는 않는다."
    >
      <Pair>
        <Path stages={[
          ["작업 증명", "PoW"],
          ["계산 능력", "전체 100 중 A는 10"],
          ["A의 계산 몫", "10%"],
        ]} />
        <Path stages={[
          ["지분 증명", "PoS"],
          ["맡긴 지분", "전체 100 중 A는 10"],
          ["A의 표 무게", "10%"],
        ]} />
      </Pair>
    </VizFrame>
  );
}

export function RecordTraceViz() {
  return (
    <VizFrame
      eyebrow="기록 X가 받는 검사"
      title="같은 잔액을 확인한 뒤에 두 방식이 갈린다"
      description="X와 Y가 모두 유효하다고 하자. 두 후보 가운데 어느 쪽을 지지하는지 비교할 때 쓰는 값이 다르다."
    >
      <div className="mb-5 border-b border-border pb-4 text-center text-sm font-semibold">
        X의 잔액 확인 · 100 − 10 = 90
      </div>
      <Pair>
        <Path stages={[
          ["PoW", "X와 Y에 쌓인 작업"],
          ["비교할 값", "각 가지의 누적 작업량"],
        ]} />
        <Path stages={[
          ["PoS 예시", "같은 대상에 투표한 A·B·D"],
          ["더한 지분", "10 + 20 + 40 = 70"],
        ]} />
      </Pair>
    </VizFrame>
  );
}

export function WorkShareViz() {
  return (
    <VizFrame
      eyebrow="계산 능력의 비율 (가정)"
      title="A의 이름 수가 달라도 두 막대에서 A의 몫은 같다"
      description="전체 계산 능력이 100이고 A의 몫이 10이다. 색을 채운 부분이 A의 몫이다."
      note="B·C·D의 몫은 20 + 30 + 40 = 90이다. 두 경우 모두 A가 맡는 비율은 10%다."
    >
      <div className="space-y-6">
        <SplitBar label="A의 이름 1개" a={10} rest={90} />
        <SplitBar label="A의 이름 100개" a={10} rest={90} />
      </div>
    </VizFrame>
  );
}
