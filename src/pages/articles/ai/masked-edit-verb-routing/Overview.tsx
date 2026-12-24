import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VERB_ROUTING_SHORT } from "./viz/verb.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview. 장면 데이터는 viz/verb.shorts.ts. 이 글에는 측정값이 없고 모든 수는 설명용 가정이다. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">"벨트를 빨갛게"와 "벨트를 지워"는 같은 편집이 아닙니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          사진 속 벨트에 마스크를 씌우고 두 가지를 요청한다고 해 봅시다. 하나는 벨트를 빨갛게, 다른 하나는 벨트를 지워 달라는 것입니다. 마스크도 같고 호출 방식도 같지만 모델에게 시키는 일은 정반대입니다.
        </p>
        <p className="leading-7">
          색 변경은 형태를 그대로 두고 속성만 바꾸라는 말이고, 삭제는 있던 것을 비우라는 말입니다. 성공 조건이 다르면 맞는 모델도, 마스크를 다루는 법도, 결과를 채점하는 기준도 달라집니다.
        </p>
      </div>
      <ShortExplainer spec={VERB_ROUTING_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          이 글은 마스크 편집을 여섯 동작으로 나눕니다. 색 변경과 재질 변경은 형태 보존, 교체는 새 물건의 경계 만들기, 추가는 없던 것의 생성, 삭제는 있던 것의 소거, 스타일 변환은 구조를 유지한 채 표면 바꾸기가 성공 조건입니다.
        </p>
        <p className="leading-7">
          이 구분은 모델 계열의 차이와도 맞물립니다. InstructPix2Pix는 마스크 없이 글 지시만으로 이미지를 편집하는 모델로 알려져 있고, FLUX.1 Kontext는 국소 편집과 인물·물체 보존을 한 모델에서 다룬다고 보고합니다. 어떤 계열이든 동작별 성공 조건은 따로 확인해야 합니다.
        </p>
        <p className="leading-7">
          이 글에는 특정 장비에서 잰 순위가 없습니다. 모델과 동작의 짝을 직접 가리는 실험을 어떻게 설계하는지, 마스크 확장과 스타일 척도를 어떻게 다루는지, 그 결과를 어떻게 라우팅 표로 옮기는지를 다룹니다.
        </p>
        <p className="leading-7">
          수치의 바닥값과 임계값은 <Link to="/cs/ai/generative-measurement-controls">계측기 검증</Link>이 소유하고, 확산 편집의 구성 요소와 안내 계수는 <Link to="/cs/ai/latent-diffusion-guidance#pipeline">잠재 확산 파이프라인</Link>이 소유합니다.
        </p>
      </div>
      <ContentBoundary article="masked-edit-verb-routing" />
    </section>
  );
}
