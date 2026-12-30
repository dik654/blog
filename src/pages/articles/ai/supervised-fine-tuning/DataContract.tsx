import ShortExplainer from "@/components/viz/ShortExplainer";
import { DATA_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import SftDataViz from "./viz/SftDataViz";

export default function DataContract() {
  return (
    <section id="data-contract" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">모범 응답을 학습에 쓰려면 대화자의 역할과 대화 형식, 출처까지 기록한다</h2>
      <ShortExplainer spec={DATA_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            한 example에는 system instruction, user request, assistant response, tool message가 함께 들어갈 수 있다. 이
            role을 special token과 구분자로 직렬화하는 규칙이 chat template이며, dataset을 만들 때 쓴 template과 serving
            template이 다르면 같은 문장도 다른 token sequence가 된다.
          </p>
        <p>
            사람이 작성했는지, 강한 model이 합성했는지, 어떤 filter와 deduplication을 거쳤는지도 provenance로 남긴다. 좋은 response를 흉내 내는
            objective는 label의 오류까지 함께 흉내 내므로, style diversity·factual verification·contamination과 refusal
            balance가 단순 example 수보다 중요할 수 있다.
          </p>
      </div>
      <SftDataViz />
      <div id="paper-flan" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Finetuned Language Models Are Zero-Shot Learners</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          FLAN 연구진은 60개가 넘는 자연어 처리 과제를 자연어 지시문으로 표현했다. 이렇게 만든 자료로 사전 학습을 마친 137B 모델을 미세 조정했다. 학습에서 보지 못한 유형의 과제는 예시를 주지 않고 풀게 해 성능을 쟀다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          과제 수와 모델 크기, 지시문의 표현을 달리한 실험에서 어떤 지시문을 섞는지가 중요했다. 이 실험만으로 SFT가 모든 대화 방식과 안전성 문제를 해결한다고 볼 수는 없다.
        </p>
      </div>
      <div id="paper-self-instruct" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Self-Instruct</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Self-Instruct는 소수의 시작 과제를 바탕으로 모델이 지시문과 입력, 출력을 만들게 한다. 형식에 맞지 않거나 서로 너무 비슷한 예시를 거른 뒤 남은 자료를 다시 미세 조정에 쓴다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공개 평가에서 얻은 향상 폭은 그때 쓴 생성 모델과 필터, 과제 분포에 따른 결과다. 모델이 만든 응답이 사실과 맞는지는 따로 확인해야 한다.
        </p>
      </div>
    </section>
  );
}
