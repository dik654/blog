import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_3 } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefsReal } from "./codeRefsReal";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function Encoding({ onCodeRef }: Props) {
  return (
    <section id="fork-shape" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">일렉트라에서 5개와 6개가 6개와 7개로 늘어난 이유</h2>
      <ShortExplainer spec={SECTION_3} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>메인넷의 비콘 상태 트리가 일렉트라에서 한 층 깊어졌다. 변경 시점은 슬롯 11,649,024다. 어느 자료형을 쓸지 판단하려면 일렉트라가 시작한 에포크 364,032를 슬롯과 동기화 위원회 기간으로 환산하면 된다. 한 에포크는 32슬롯이고 한 기간은 256에포크다.</p>
      </div>

      <ExplainedFormula
        question="일렉트라는 몇 번 슬롯에서 시작하며 어느 위원회 기간에 속할까?"
        idea="시작 에포크에 32를 곱하면 첫 슬롯이 나온다. 에포크를 256으로 나눈 몫이 기간 번호다."
        formula={String.raw`slot_E=364032\times32=11649024,\qquad period_E=\left\lfloor\frac{364032}{256}\right\rfloor=1422`}
            mobileFormula={String.raw`\begin{aligned}slot_E&=364032\times32\\&=11649024\\period_E&=\lfloor364032/256\rfloor\\&=1422\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}slot_E&=\underbrace{364032}_{\text{시작 에포크}}\times\underbrace{32}_{\text{슬롯 수}}\\&=11649024\\period_E&=\left\lfloor\frac{364032}{256}\right\rfloor\\&=1422\end{aligned}`}
        operations={[
          {
            expression: String.raw`364032\times32=11649024`,
            annotation: [
              "일렉트라 시작 에포크에 한 에포크의 슬롯 수를 곱한다",
              "일렉트라에 속하는 첫 슬롯이 나온다",
            ],
          },
          {
            expression: String.raw`364032/256=1422`,
            annotation: [
              "동기화 위원회 하나가 256에포크를 맡는다",
              "나머지가 0이므로 이 에포크에서 기간 1,422가 시작한다",
            ],
          },
        ]}
        terms={[
          { symbol: "364032", name: "일렉트라 시작 에포크", description: "합의 명세 v1.6.1 메인넷 설정의 ELECTRA_FORK_EPOCH다." },
          { symbol: "32", name: "에포크당 슬롯 수", description: "메인넷 phase0 기본값의 SLOTS_PER_EPOCH다." },
          { symbol: "256", name: "한 기간의 에포크 수", description: "메인넷 Altair 기본값의 EPOCHS_PER_SYNC_COMMITTEE_PERIOD다." },
          { symbol: "1422", name: "동기화 위원회 기간 번호", description: "U1422의 서명을 확인할 위원회를 고를 때 쓴다." },
        ]}
        assumptions={[
          "이더리움 합의 명세 v1.6.1에서 메인넷의 기본값과 설정을 함께 쓴다.",
          "계산을 보여 주기 위해 U1422를 가정했다. 실제 네트워크 응답을 측정하지 않았다.",
        ]}
        interpretation="슬롯 11,649,024에서 일렉트라와 위원회 기간 1,422가 함께 시작한다. 이때부터 U1422의 두 경로에 필요한 값은 Base의 5개와 6개에서 Electra의 6개와 7개로 늘어난다."
      />

      <div className="mt-8 grid gap-px bg-border p-px sm:grid-cols-3">
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">다음 위원회</p>
          <p className="mt-2 font-mono text-lg font-bold">Base 5 → Electra 6</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">비콘 상태 트리에서 한 층 더 올라간다</p>
        </div>
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">확정 기록</p>
          <p className="mt-2 font-mono text-lg font-bold">Base 6 → Electra 7</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">확정한 체크포인트의 루트를 확인할 경로가 한 층 늘어난다</p>
        </div>
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">실행 페이로드</p>
          <p className="mt-2 font-mono text-lg font-bold">Electra 4</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">비콘 블록 본문에 실행 헤더가 들어 있는지 확인한다</p>
        </div>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral mt-8 max-w-none dark:prose-invert">
        <p><code>LightClientHeader</code>도 포크에 따라 다르다. Bellatrix에는 비콘 헤더만 있다. Capella, Deneb, Electra에는 실행 페이로드 헤더와 증명 경로의 값 4개가 더 있다. 비콘 헤더의 <code>state_root</code>는 비콘 상태를 가리킨다. 계정 증명을 대조할 기준은 실행 헤더에 있는 같은 이름의 <code>state_root</code>다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="포크별 헤더와 증명 길이 보기"
          onClick={() => onCodeRef("helios-fork-types", codeRefsReal["helios-fork-types"])}
        />
      </div>
    </section>
  );
}
