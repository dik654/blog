import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IDENTITY_DIVERSITY_SHORT } from "./viz/diversity.shorts";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

/** 본문 대응: 장면 1~6이 이 글의 절 순서(seed-null → blend-regression → distillation-bottleneck → bank-capacity → diversity-gate)와 같다. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">서로 다른 인물 100명을 만들 때 무엇을 바꿔야 하는지 어떻게 가리나</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          캐릭터 얼굴이 100개 필요하다고 해 봅시다(설명용 가정 사례입니다). 같은 묘사 문장에 시드를 100번 바꿔 뽑으면 되는지, 묘사를 바꿔야 하는지, 모델이나 참조 이미지를 바꿔야 하는지가 첫 질문입니다.
        </p>
        <p className="leading-7">
          이 글은 그 답을 보여 주는 대신 답을 가리는 실험 설계를 다룹니다. 입력을 하나씩만 바꾸고, 같은 사람인지 판정하는 기준을 먼저 세우고, 쌍이 몇 개여야 결론이 흔들리지 않는지를 계산합니다.
        </p>
      </div>
      <ShortExplainer spec={IDENTITY_DIVERSITY_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          그림의 흔들 수 있는 입력은 네 가지입니다. 시드, 묘사 문장, 모델 가중치, 참조 뱅크이고 앞의 셋은 모델이 학습한 분포 안에서만 움직이며 마지막 하나만 분포 밖의 인물을 직접 넣습니다.
        </p>
        <p className="leading-7">
          어느 입력이 얼마나 기여하는지는 모델마다 달라서 이 글의 문장을 결론으로 가져가면 안 됩니다. 가져갈 것은 비교 설계입니다. 입력 하나만 바꾼 묶음끼리 쌍 유사도를 비교하고, 같은 설정으로 두 번 뽑은 묶음을 바닥 기준으로 둡니다.
        </p>
        <ContentBoundary article="generative-identity-diversity" />
        <p className="leading-7">
          정체성 판정 임계값과 계측기의 적용 범위는 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이, 참조로 정체성을 넣는 방식은{" "}
          <Link to="/cs/ai/reference-identity-pose-separation#attention-injection">정체성과 포즈 분리</Link>가 다룹니다.
        </p>
      </div>
    </section>
  );
}
