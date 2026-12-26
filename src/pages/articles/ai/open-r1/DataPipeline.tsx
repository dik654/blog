import DataLineageViz from "./viz/DataLineageViz";
import DataFunnelViz from "./viz/DataFunnelViz";

export default function DataPipeline() {
  return (
    <section id="data-pipeline" data-teach-level="artifact" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Reasoning data는 생성된 답보다 다시 검증할 수 있는 lineage가 중요하다
      </h2>

      <DataLineageViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Teacher가 긴 solution을 만들었다고 곧바로 좋은 SFT data가 되지는 않는다. Final answer가 맞아도 중간 설명은 모순될 수 있고, parser가 받기 쉬운 표현만 남기면 data distribution도 좁아진다.
        </p>
        <p className="leading-8">
          Raw generation은 덮어쓰지 않는다. Parser output, verifier result, filtering reason을 따로 열에 남겨 두면 verifier가 나아진 뒤에도 trace 전체를 다시 생성할 필요 없이 다시 처리할 수 있다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Dataset 숫자는 generation 수와 unique problem 수를 구분한다</h3>
      </div>

      <DataFunnelViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-8">
          OpenR1-Math-220k update는 약 40만 problem에 답을 두 개씩, 모두 80만 trace를 생성한 뒤 correctness filtering을 거쳐 약 22만 problem의 trace를 남겼고, 그 과정을 공개했다.
        </p>
        <p className="leading-8">
          이를 “220k trace를 생성했다”로 줄여 말하면 sampling budget과 selection rate가 사라진다. Problem ID, candidate index, teacher checkpoint, sampling setting을 함께 남겨야 후보 수와 최종 행 수가 구분된다.
        </p>

        <h3>Stricter filtering은 항상 더 좋은 학습 data를 뜻하지 않는다</h3>
        <p className="leading-8">
          정답 verifier와 길이·format filter를 강하게 걸면 noise는 줄어든다. 그 대신 어렵거나 표현이 다양한 problem까지 함께 사라질 수 있다.
        </p>
        <p className="leading-8">
          작은 token budget에서는 깨끗한 subset이 더 빨리 배워지기도 한다. training이 길어지면 넓은 coverage가 다시 중요해지므로, 같은 update token budget에서 filter와 coverage를 ablation한다.
        </p>

        <h3>Contamination은 prompt provenance와 n-gram을 함께 본다</h3>
        <p className="leading-8">
          지금의 Open-R1 저장소는 benchmark prompt와의 8-gram overlap으로 decontamination하는 script를 제공한다. 재현할 수 있는 기준선이지만 뜻은 같고 표현만 바꾼 paraphrase나 teacher가 외운 풀이까지 걸러내지는 못한다.
        </p>
        <p className="leading-8">
          Exact나 n-gram으로 제거한 수는 source, contest, year split과 함께 보고한다. Semantic audit 결과와 benchmark가 공개된 뒤의 problem을 별도 holdout으로 두면 검증이 한층 단단해진다.
        </p>

        <h3>Data release도 executable artifact처럼 versioning한다</h3>
        <p className="leading-8">
          Dataset revision에는 source license, raw generation pointer, parser와 verifier commit, filter config, 제거 수의 내역, split manifest를 함께 담는다. 그래야 성능 차이가 model update에서 왔는지 data revision에서 왔는지 갈라지고, 다른 팀도 같은 기준으로 SFT와 RL prompt pool을 다시 만들 수 있다.
        </p>
      </div>

      <div
        id="standard-open-r1-data"
        className="not-prose my-8 scroll-mt-24 border-l border-border pl-4"
      >
        <p className="text-xs font-bold text-foreground">
          공식 프로젝트 기록 · OpenR1-Math data generation
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Open-R1 update는 source problem마다 teacher completion을 여러 개 만들고 correctness filter를 거쳐 학습 subset을 공개했다. 그 기록 문서는 최종 행 수만이 아니라 generation budget, filter, training 결과를 함께 견준다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          어느 update에서 깨끗한 subset이 유리했다는 관찰을 모든 token budget과 domain의 일반 법칙으로 넓혀서는 안 된다. 같은 budget의 coverage ablation으로 다시 확인하는 편이 낫다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://huggingface.co/blog/open-r1/update-2"
          target="_blank"
          rel="noreferrer"
        >
          생성 수·filter·distillation 결과의 공식 기록 보기
        </a>
      </div>
    </section>
  );
}
