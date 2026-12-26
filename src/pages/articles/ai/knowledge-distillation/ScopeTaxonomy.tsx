import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KD_SCOPE } from "./viz/classic-sections.shorts";

export default function ScopeTaxonomy() {
  return (
    <section id="distillation-scope" className="mb-16 scroll-mt-20 space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · what to distill</p>
        <h2 className="mt-2 text-2xl font-bold">
          Distillation은 배포 task 하나가 아니라 여러 task의 능력까지
          겨냥할 수 있다
        </h2>
      </header>
      <ShortExplainer spec={KD_SCOPE} />
      <TermBreakdown
        title="Task-specific distillation과 capability distillation의 차이"
        description="같은 teacher-student 관계라도 무엇을 옮기려 하느냐에 따라 학습 데이터와 평가 기준이 달라진다."
        items={[
          {
            term: "Task-specific distillation",
            description:
              "배포할 task 하나에 좁혀 teacher의 행동을 재현하도록 학습한다.",
            example:
              "(가정) 감성분류에서 teacher 정확도가 94%이고 student가 92%까지 따라가면 그 task만 보고 승인한다.",
            boundary:
              "학습에 없던 새 task로 일반화된다는 보장이 없고, 같은 task 안에서도 out-of-distribution 입력에는 약할 수 있다.",
          },
          {
            term: "Capability distillation",
            description:
              "여러 task에 걸친 teacher의 일반 능력을 student가 폭넓게 재현하도록 학습한다.",
            example:
              "(가정) 요약·코드·수학·대화 네 benchmark 평균에서 teacher 62점과 student 점수의 차이를 함께 본다.",
            boundary:
              "폭넓은 데이터가 있어야 해서 학습 비용이 크고, task 하나만 놓고 보면 좁게 배운 task-specific student보다 낮을 수 있다.",
          },
        ]}
      />
      <p>
        앞 절까지는 teacher signal을 student에게 어떻게(logit·feature) 전할지를 다뤘다. 이번에는 무엇을 전할지, 곧 distillation의 목표 범위다. 배포할 task 하나에 좁게 맞출지, 여러 task에 걸친 일반 능력까지 맞출지에 따라 필요한 데이터와 평가 기준이 달라진다.
      </p>
      <p>
        Task-specific distillation은 student가 배포할 task 하나에서만 teacher를 따라가면 되니, 그 task의 held-out 정확도만으로 승인할 수 있다. 감성분류 teacher를 그 task에만 증류했다면 다른 task 성능은 애초에 목표가 아니다.
      </p>
      <p>
        Capability distillation은 teacher가 코딩·추론·대화처럼 여러 task에 걸쳐 지닌 일반 능력을 student에게 옮기려 한다. 그러니 task 하나가 아니라 benchmark suite 평균으로 검증해야 한다.
      </p>
      <p>
        (가정) Teacher가 요약, 코드, 수학, 대화 네 benchmark에서 평균 62점을 낸다면, capability distillation의 student도 이 네 평균을 함께 봐야 한다. 그중 하나만 잘하는 student로는 대신할 수 없다.
      </p>
      <p>
        이 축은 teacher가 어떤 dataset으로 student의 학습 데이터를 만드느냐와도 이어진다. Teacher가 직접 만든 synthetic dataset으로 student를 학습시키는 문제는{" "}
        <Link to="/cs/ai/synthetic-data-and-data-flywheel#generation-sources">
          synthetic data generation
        </Link>
        에서 다루는 주제인데, 그 dataset이 어떤 task·capability를 겨냥해 만들어졌는지가 이 절의 범위 선택과 맞물린다.
      </p>
    </section>
  );
}
