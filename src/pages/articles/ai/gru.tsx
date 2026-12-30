import ShortExplainer from "@/components/viz/ShortExplainer";
import Variants from "./lstm/Variants";
import { GRU_GATES } from "./gru/viz/two-gates.shorts";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./gru/codeRefs";
import { gruTree } from "./gru/fileTree";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function GRUArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <RnnTrackLocator current="gates" question="GRU는 셀 상태를 따로 두지 않고 리셋 게이트와 갱신 게이트로 은닉 상태 하나를 어떻게 바꿀까?" fixture="hprev=(2,−1)에 리셋 마스크 (0,.5)를 적용해 후보를 만들 때 쓸 과거 정보를 구한다. 이어서 z=.25로 기존 상태와 후보를 보간한다." parentHref="/cs/ai/rnn#overview" parentLabel="현재 입력과 직전 은닉 상태를 합치는 순환 계산" secondaryHref="/cs/ai/lstm" secondaryLabel="셀 상태와 게이트 세 개로 경로를 나눈 LSTM" />
      <section id="overview" className="scroll-mt-20 space-y-4">
        <p className="text-sm font-semibold text-primary">One gate at a time</p>
        <h2 className="text-3xl font-bold tracking-tight">
          리셋 게이트로 후보를 만들고 갱신 게이트로 기존 상태와 섞는다
        </h2>
        <ShortExplainer spec={GRU_GATES} />
        <p className="text-lg leading-8 text-foreground/90">
          네 줄짜리 GRU 식은 한꺼번에 펼치면 무엇이 어디에 곱해지는지 놓치기 쉽다.
          그래서 reset gate가 과거를 거르는 자리, candidate의 모양, update gate가 두
          state를 보간하는 이유를 하나씩 본 다음 마지막에 recurrent transition 하나로
          묶는다.
        </p>
      </section>
      <Variants onCodeRef={sidebar.open} codeRefs={codeRefs} />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: gruTree }}
        projectMetas={{
          torch: {
            id: "torch",
            label: "PyTorch · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </article>
  );
}
