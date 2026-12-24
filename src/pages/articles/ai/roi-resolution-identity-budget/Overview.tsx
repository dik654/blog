import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROI_BUDGET_SHORT } from "./viz/roi.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 쇼츠 6장면 전체. 숫자는 ../roi-resolution-identity-budget.tsx 머리 주석의 설명용 가정. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">같은 편집이 얼굴 크기에 따라 성공하고 실패합니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          전신 그림을 사진처럼 다듬어 달라고 했더니 인물이 다른 사람이 됐다고 해 봅시다(설명용으로 구성한 가정 사례입니다). 노이즈 비율을 낮춰 원본을 많이 남겼는데도 그렇습니다. 같은 편집을 얼굴만 크게 잘라 걸면 인물이 유지됩니다.
        </p>
        <p className="leading-7">
          모델도 프롬프트도 같은데 결과가 갈리는 이유를 묻는 글입니다. 아래 그림은 작은 얼굴이 잠재 공간에서 몇 칸을 받는지, 잘라 보내면 무엇이 달라지는지, 크롭이 예산을 넘으면 무엇이 되돌려지는지를 차례로 보입니다.
        </p>
      </div>
      <ShortExplainer spec={ROI_BUDGET_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          이 글은 실험 보고가 아니라 이런 질문을 가릴 때 실험을 어떻게 설계하는지와 공개 문헌이 말하는 것을 정리합니다. 얼굴이 몇 픽셀일 때 무너지는지는 모델·편집 종류·판정 기준에 따라 달라서 숫자 하나로 옮길 수 없습니다.
        </p>
        <p className="leading-7">
          그래서 각 절은 원리와 계산(모두 가정값), 그 값을 내 환경에서 재는 방법의 순서로 갑니다. 마지막 절에 직접 열어 본 문헌과 열지 못한 것을 따로 적었습니다.
        </p>
      </div>
      <ContentBoundary article="roi-resolution-identity-budget" />
      <div className={PROSE}>
        <p className="leading-7">
          정체성 판정에 쓰는 임계값과 계측기 검증은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이, 잠재 공간의 압축 비율은{" "}
          <Link to="/cs/ai/latent-diffusion-guidance#compression">잠재 확산</Link>이, 편집 동작의 분류는{" "}
          <Link to="/cs/ai/masked-edit-verb-routing">편집 동작과 모델 라우팅</Link>이 소유합니다.
        </p>
      </div>
    </section>
  );
}
