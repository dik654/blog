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
      <h2 className="mb-6 text-2xl font-bold">같은 편집이 얼굴 크기에 따라 성공하고 실패한다</h2>
        <ShortExplainer spec={ROI_BUDGET_SHORT} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          전신 그림을 사진처럼 다듬어 달라고 했더니 인물이 다른 사람이 됐다고 해 보자(설명용으로 구성한 가정 사례다). 원본을 많이 남기려고 노이즈 비율을 낮췄는데도 그렇다. 그런데 얼굴만 크게 잘라 같은 편집을 걸면 인물이 유지된다.
        </p>
        <p className="leading-7">
          모델도 프롬프트도 같은데 왜 결과가 갈릴까? 이 글이 묻는 것이다. 위 그림은 작은 얼굴이 잠재 공간에서 몇 칸을 받는지, 잘라 보내면 무엇이 달라지는지, 크롭이 예산을 넘으면 무엇이 도로 되돌아가는지를 차례로 보여 준다.
        </p>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          실험 보고가 아니라, 이런 질문을 가릴 때 실험을 어떻게 설계하는지와 공개 문헌이 뭐라고 말하는지를 정리한 글이다. 얼굴이 몇 픽셀일 때 무너지는지는 모델, 편집 종류, 판정 기준에 따라 달라서 숫자 하나로 옮길 수 없다.
        </p>
        <p className="leading-7">
          그래서 절마다 원리와 계산(모두 가정값)을 보인 다음, 그 값을 내 환경에서 재는 방법으로 간다. 직접 열어 본 문헌과 열지 못한 것은 마지막 절에 따로 적었다.
        </p>
      </div>
      <ContentBoundary article="roi-resolution-identity-budget" />
      <div className={PROSE}>
        <p className="leading-7">
          정체성 판정에 쓰는 임계값과 계측기 검증은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>에서, 잠재 공간의 압축 비율은{" "}
          <Link to="/cs/ai/latent-diffusion-guidance#compression">잠재 확산</Link>에서, 편집 동작의 분류는{" "}
          <Link to="/cs/ai/masked-edit-verb-routing">편집 동작과 모델 라우팅</Link>에서 다룬다.
        </p>
      </div>
    </section>
  );
}
