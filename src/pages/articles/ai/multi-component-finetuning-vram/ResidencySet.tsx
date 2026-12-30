import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import TermBreakdown from "@/components/articles/term-breakdown";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FreezeViz from "./viz/FreezeViz";
import { RESIDENCY_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ResidencySet({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="residency-set" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">동결은 배우지 않는다는 뜻이지 없어도 된다는 뜻이 아니다</h2>
      <ShortExplainer spec={RESIDENCY_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          공식 학습 스크립트를 열어 보면 세 부품을 모두 동결한 다음 셋 다 장치로 옮긴다. 이 두 줄에 이 글의 논지가
          들어 있다. 동결은 gradient를 만들지 않겠다는 선언이고, 장치로 옮기는 것은 계산에 참여시키겠다는
          선언이라 둘은 서로 독립이다.
        </p>

        <p className="leading-7">
          동결된 부품에서 줄어드는 것은 그 파라미터의 gradient와 optimizer state 두 가지뿐이다. 가중치는 forward를
          돌리려면 그대로 있어야 하고, forward 중에 만들어진 중간 값도 뒤에서 역전파가 지나갈 경로에 있으면 남아
          있어야 한다.
        </p>

        <p className="leading-7">
          그래서 학습 중 장치에 있는 것을 네 갈래로 나누면 계산이 쉬워진다. 학습 대상 파라미터, 그 파라미터의
          gradient와 optimizer state, 동결 부품의 가중치, 그리고 모든 부품이 남기는 activation이다. 앞의 둘만
          어댑터 크기에 비례하고 나머지는 그렇지 않다.
        </p>
      </div>

      <FreezeViz />

      <div className="not-prose mt-6 flex flex-wrap items-center gap-2">
        <CodeViewButton onClick={() => onCodeRef("freeze-and-move", codeRefs["freeze-and-move"])} />
        <span className="text-xs text-muted-foreground">세 부품을 동결한 뒤 셋 다 장치로 옮기는 부분</span>
      </div>

      <TermBreakdown
        title="학습 중 장치에 있는 네 갈래"
        description="무엇이 어댑터 크기에 비례하고 무엇이 그렇지 않은지가 판단의 핵심이다."
        items={[
          {
            term: "학습 대상 파라미터",
            description: "어댑터처럼 gradient를 받는 텐서이다. LoRA에서는 전체의 1% 미만인 경우가 흔하다.",
            example: "rank 16 어댑터 수백만 개는 bf16으로 수 MB 수준이다.",
            boundary: "이 항목만 보고 전체 메모리를 추정하면 실제와 크게 어긋난다.",
          },
          {
            term: "gradient와 optimizer state",
            description: "학습 대상에만 붙는다. Adam 계열이면 파라미터당 여러 벌의 상태가 추가된다.",
            example: "어댑터만 학습하면 이 항목도 어댑터 크기에 비례해 작아진다.",
            boundary: "전체 미세조정으로 바꾸는 순간 이 항목이 지배적이 된다.",
          },
          {
            term: "동결 부품 가중치",
            description: "학습하지 않아도 forward를 돌려야 하므로 전부 상주한다.",
            example: "denoiser·autoencoder·text encoder의 가중치 합이 그대로 들어간다.",
            boundary: "dtype을 낮추면 줄지만 품질과 수치 안정성을 함께 봐야 한다.",
          },
          {
            term: "activation",
            description: "역전파에 쓸 중간값이다. 배치 크기와 해상도, 영상의 프레임 수에 따라 달라진다.",
            example: "가로와 세로를 두 배씩 늘리면 픽셀 수가 네 배가 된다. 이때 중간값이 차지하는 공간도 커질 수 있다.",
            boundary: "gradient checkpointing으로 줄일 수 있지만 재계산 시간이 늘어난다.",
          },
        ]}
      />

      <h3 id="frozen-forward" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        매 스텝 다시 올리면 전송 비용이 든다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          학습 스텝마다 오토인코더가 이미지를 잠재 표현으로 바꾸고 문장 인코더가 캡션을 임베딩으로 바꾼다.
          잡음 제거기는 잡음을 섞은 잠재 표현과 문장 임베딩을 받는다. 이 구성에서는 전송을 반복하지 않으려고 세 부품을 모두 장치에 둔다.
        </p>

        <p className="leading-7">
          같은 이미지와 캡션을 다시 쓸 때는 두 인코더의 출력을 재사용할 수 있는지 확인한다. 두 인코더를 동결하고
          전처리와 계산 결과까지 같게 유지할 수 있다면 매번 다시 계산할 필요가 없다.
        </p>

        <p className="leading-7">
          이 관찰이 뒤에서 볼 사전계산의 근거이다. 결과를 미리 구해 두면 두 부품을 학습 중에 아예 장치에서 내릴 수
          있고, 그만큼이 통째로 예산에서 빠진다. 다만 데이터 증강이 이 전제를 깨뜨리는 경우가 있어 조건을 확인해야
          한다.
        </p>
      </div>

      <div className="not-prose mt-6 flex flex-wrap items-center gap-2">
        <CodeViewButton onClick={() => onCodeRef("per-step-forward", codeRefs["per-step-forward"])} />
        <span className="text-xs text-muted-foreground">매 스텝 autoencoder와 text encoder를 호출하는 루프</span>
      </div>
    </section>
  );
}
