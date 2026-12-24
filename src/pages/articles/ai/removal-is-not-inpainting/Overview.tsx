import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REMOVAL_SHORT } from "./viz/remove.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview. 장면 데이터는 viz/remove.shorts.ts. 이 글에는 측정값이 없고 모든 수는 설명용 가정이다. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">가방을 지워 달라고 했는데 다른 가방이 생기는 이유</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          배경 앞에 놓인 가방을 마스크로 가리고 확산 인페인팅 모델에 지워 달라고 요청하면, 가방이 사라지는 대신 모양이 다른 가방이 나타나는 일이 흔합니다. 모델 탓처럼 보이지만 이 현상은 도구의 성질에서 나옵니다.
        </p>
        <p className="leading-7">
          확산 모델은 마스크 안을 그럴듯한 내용으로 채우도록 학습됩니다. 지우기의 성공 조건은 새 물체가 없는 것인데, 채우는 도구에게 "아무것도 없음"은 그릴 수 있는 대상이 아닙니다.
        </p>
      </div>
      <ShortExplainer spec={REMOVAL_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          그래서 질문이 바뀝니다. 더 좋은 확산 모델을 찾기보다, 처음부터 비우는 일을 하도록 만든 모델과 그 모델에 맞는 입력 계약을 고르는 것이 맞는지를 묻습니다.
        </p>
        <p className="leading-7">
          문헌도 같은 방향을 가리킵니다. SmartEraser는 마스크 영역을 입력에서 지우고 채우는 방식이 무엇이 있었는지 모르는 채 채워서 불안정하다고 지적하고, ObjectDrop은 물체를 지울 때 그림자와 반사 같은 물리적 영향까지 다뤄야 한다고 봅니다.
        </p>
        <p className="leading-7">
          이 글에는 특정 모델이나 장비의 실패율이 없습니다. 지우기를 어떤 조건으로 시험하는지, 세기 같은 연속 손잡이에서 무엇을 확인하는지, 두 단계 조합을 어떤 게이트로 걸러 내는지의 설계를 다룹니다.
        </p>
        <ContentBoundary article="removal-is-not-inpainting" />
        <p className="leading-7">
          동작 분류와 마스크 확장의 방향은 <Link to="/cs/ai/masked-edit-verb-routing">편집 동작과 모델 라우팅</Link>이, 대조군과 바닥값은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이 소유합니다.
        </p>
      </div>
    </section>
  );
}
