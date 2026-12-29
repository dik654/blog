import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import PeriodHandoffViz from "./viz/PeriodHandoffViz";

interface Props { title: string; onCodeRef: (key: string, ref: CodeRef) => void }

export default function CommitteeLifecycle({ title, onCodeRef }: Props) {
  return (
    <section id="committee-lifecycle" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <PeriodHandoffViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p><code>T0</code>에는 현재 위원회 <code>K0</code>와 다음 위원회 <code>K1</code>이 함께 있다. <code>u-8193</code>의 서명 슬롯 8,193은 기간 1에 속하므로 이때의 서명은 <code>K0</code> 대신 <code>K1</code>으로 확인한다.</p>
        <p>갱신 자료가 제시한 다음 위원회 <code>K2</code>는 서명 대상 헤더가 가리키는 상태에 들어 있어야 한다. 이를 입증하는 머클 경로가 틀리면 서명이 맞아도 <code>K2</code>를 다음 위원회로 쓸 수 없다.</p>
      </div>
      <ExplainedFormula
        question="서명 슬롯은 어느 동기화 위원회가 맡을까?"
        idea="슬롯을 에포크로 바꾸고 에포크를 기간으로 바꾼다. 두 번 모두 나눗셈의 몫을 쓴다. 메인넷에서는 두 상수의 곱이 8,192슬롯이다."
        formula={String.raw`period(s)=\left\lfloor\frac{\lfloor s/S_{epoch}\rfloor}{E_{period}}\right\rfloor=\left\lfloor\frac{s}{8192}\right\rfloor`}
            mobileFormula={String.raw`\begin{aligned}period(s)&=\left\lfloor\frac{\lfloor s/S_{epoch}\rfloor}{E_{period}}\right\rfloor\\&=\left\lfloor\frac{s}{8192}\right\rfloor\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}period(s)&=\biggl\lfloor\frac{\underbrace{\lfloor s/S_{epoch}\rfloor}_{\text{에포크 번호}}}{\underbrace{E_{period}}_{\text{기간당 에포크}}}\biggr\rfloor\\&=\underbrace{\left\lfloor\frac{s}{8192}\right\rfloor}_{\text{메인넷에서의 몫}}\end{aligned}`}
        operations={[
          { expression: String.raw`\lfloor s/S_{epoch}\rfloor`, annotation: ["서명 슬롯을 에포크당 32슬롯으로 나눈다", "슬롯 8,192는 에포크 256이다"] },
          { expression: String.raw`\left\lfloor\frac{s}{8192}\right\rfloor`, annotation: ["두 번 몫을 구해도 32×256=8,192로 한 번 나눈 몫과 같다", "8,191은 기간 0, 8,192는 기간 1이다", "8,192의 서명은 기간 0 위원회로 확인할 수 없다"] },
        ]}
        terms={[
          { symbol: "s", name: "서명 슬롯", description: "집계 서명을 만든 비콘 슬롯이다." },
          { symbol: "S_{epoch}", name: "에포크당 슬롯 수", description: "메인넷 기본값은 한 에포크에 32슬롯이다." },
          { symbol: "E_{period}", name: "기간당 에포크 수", description: "메인넷 기본값은 기간마다 256에포크다." },
          { symbol: "8192", name: "기간당 슬롯 수", description: "32×256슬롯이며 슬롯마다 12초면 약 27.3시간이다." },
          { symbol: "period(s)", name: "위원회 기간 번호", description: "서명을 확인할 현재 위원회와 다음 위원회 중 하나를 고르는 기준이다." },
        ]}
        assumptions={[
          "S_epoch와 E_period는 해당 네트워크 설정에서 읽는다. 다른 네트워크에는 32와 256을 그대로 쓰지 않는다.",
          "위원회 기간과 약한 주관성 기간은 다르다. 위원회 기간만으로 확정 시각을 보장할 수도 없다.",
          "명세의 서명 슬롯과 서명 대상 슬롯 사이 관계, 포크 전환 규칙을 함께 확인한다.",
        ]}
        interpretation="슬롯 8,191은 기간 0, 슬롯 8,192는 기간 1에 속한다. 8,192에서 나온 서명은 기간 0의 위원회 대신 기간 1의 위원회로 확인한다. 약 27.3시간은 위원회 교체 주기다. 체크포인트를 신뢰할 수 있는 기간을 알려 주지는 않는다."
      />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>확정 슬롯이 다음 기간으로 넘어갈 때 두 명단을 함께 바꾼다</h3>
        <p><code>u-8193</code>의 확정 슬롯 8,192에서 <code>T0</code>의 기간 0이 기간 1로 넘어간다. 적용 함수는 다음 위원회 자리에 있던 <code>K1</code>을 현재 위원회로 옮기고 검증한 <code>K2</code>를 새 다음 위원회로 넣는다. 참여 최댓값은 이전 기간 칸으로 옮긴 뒤 현재 값을 0으로 초기화한다.</p>
        <p>기간이 바뀌었는데 다음 위원회를 검증해 두지 않았다면 새 서명을 확인할 공개 키가 없다. 임의 서버가 보낸 명단을 그대로 쓸 수는 없다. 기존 확정 상태와 이어지는 갱신 자료를 다시 요청하거나 새 체크포인트를 별도로 승인해 초기 상태부터 다시 구성해야 한다.</p>
      </div>
      <div className="not-prose mt-5">
        <CodeViewButton label="위원회 교체 코드 보기" onClick={() => onCodeRef("hl-apply-update", codeRefs["hl-apply-update"])} />
      </div>
    </section>
  );
}
