import SmoothieQwen from "./smoothie-qwen-weight-editing/SmoothieQwen";
import ContentBoundary from "@/components/articles/content-boundary";
import SmoothieQwenViz from "./smoothie-qwen-weight-editing/viz/SmoothieQwenViz";
import { QwenCandidateReturn, SmoothieQwenLocator } from "./shared/QwenKoreanPathLocator";

export default function SmoothieQwenWeightEditingArticle() {
  return (
    <article className="space-y-12">
      <SmoothieQwenLocator />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">다시 학습하지 않고 출력층만 고치는 길</h2>
        <div className="not-prose mb-6">
          <SmoothieQwenViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            다국어 출력 문제 전체를 다루지는 않는다. 확인하는 것은 <strong>학습이 끝난 Qwen의
            출력층을 다시 학습하지 않고 고치는 방법</strong> 하나다. Unicode·tokenizer로 만든 risk가
            실제 언어 판정기는 아니라는 경계를 먼저 세우고, scale 함수·logit 변화·softmax의 상대 효과를
            거쳐 원본과 변환본을 같은 prompt로 비교한다.
          </p>
          <p>
            진단·prompt·runtime guard·배포 선택까지의 상위 흐름은
            <a href="/cs/ai/qwen-korean-consistency"> Qwen 한국어 일관성 글</a>의
            몫이다. 여기서는 weight artifact와 정상 번역 회귀까지 포함한
            변환 검증에만 집중한다.
          </p>
          <p>
            질문도 같은 것을 쓴다. “9,600원을 세 사람이 같은 금액으로 나누고,
            마지막에 ‘서울’을 중국어로 번역해 주세요.” 계산 설명에 원치 않은 언어가 섞이는 일은 줄이되
            정답 3,200원과 요청받은 번역 “首尔”은 지켜야 한다.
          </p>
        </div>
        <ContentBoundary article="smoothie-qwen-weight-editing" />
      </section>
      <SmoothieQwen />
      <QwenCandidateReturn kind="출력층 보정" />
    </article>
  );
}
