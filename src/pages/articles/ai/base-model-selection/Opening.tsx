import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASE_MODEL_FUNNEL_SHORT } from "./viz/funnel.shorts";
import { BASE_OPENING_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(funnel). 숫자는 ../base-model-selection.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 학습을 다 마치고 나서야 라이선스를 열었다</h2>
        <ShortExplainer spec={BASE_OPENING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            순위표 위쪽에서 고른 공개 모델로 2주 동안 자료를 만들고 학습까지 끝낸 팀이 있다고 해 보자(설명용으로 구성한 가상 사례다). 서비스에 붙이려고 라이선스 파일을 처음 열었더니, 모델과 파생 모델은 물론 모델의 출력까지 상업 목적으로 쓸 수 없다고 적혀 있다.
          </p>
          <p className="leading-7">
            학습한 어댑터도 파생 모델이니 같은 제한을 받는다. 아까운 것은 자료와 학습 시간이라기보다, 5분이면 끝났을 확인을 맨 끝에 하는 바람에 2주를 쓰고 나서야 모델을 다시 골라야 한다는 점이다.
          </p>
          <p className="leading-7">
            기반 모델 고르기는 좋은 모델을 찾는 일처럼 들리지만 실제로는 쓸 수 없는 모델을 빨리 버리는 일에 가깝다. 라이선스 말고도 장비에 안 올라가거나 한국어가 토큰을 너무 많이 먹거나 채팅 템플릿이 어긋나 있으면 같은 일이 벌어지기 때문이다. 모델 이름은 날짜가 붙은 예로만 들고(2026-12-25에 원문과 모델 저장소 정보를 직접 열어 확인한 값), 걸러 내는 순서와 읽는 곳을 중심으로 본다. <Link to="/cs/ai/model-adaptation-project-map">프로젝트 한 바퀴</Link>의 다섯 번째 걸음이다.
          </p>
        </div>
        <ContentBoundary article="base-model-selection" />
      </section>

      <section id="funnel" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 값싼 확인부터 비싼 확인으로</h2>
        <ShortExplainer spec={BASE_MODEL_FUNNEL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            걸러 내는 순서는 확인에 드는 비용으로 정한다. 라이선스는 읽으면 되고 장비는 곱셈이며, 한국어는 토큰을 세는 몇 줄이고 템플릿은 대화 하나를 찍어 보면 된다. 평가셋을 풀게 하는 일이 가장 비싸므로 마지막에 남은 둘에게만 한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 6, 4, 3, 2는 가상 후보 여섯 개를 예로 든 숫자이며, 눈여겨볼 것은 개수보다 순서다. 앞쪽 확인은 모델을 내려받지 않아도 되므로 후보가 많을수록 평가셋을 돌리는 횟수가 크게 줄어든다. 그림의 여섯 걸음은 뒤의 절들이 이어받는다(이용 조건은 3~4절, 장비와 한국어는 5~6절, 카드와 템플릿은 7~8절, 평가셋은 9절). 학습 도구가 그 모델을 지원하는지 확인하는 일은 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>의 몫이다.
          </p>
        </div>
      </section>
    </>
  );
}
