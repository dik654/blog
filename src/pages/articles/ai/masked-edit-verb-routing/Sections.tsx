import ShortExplainer from "@/components/viz/ShortExplainer";
import { VERB_DISPOSITION, VERB_HINT, VERB_ROUTE, VERB_STYLE } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import MaskExpandViz from "./viz/MaskExpandViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Brooks et al., InstructPix2Pix: Learning to Follow Image Editing Instructions",
    href: "https://arxiv.org/abs/2211.09800",
    note: "초록을 열어 확인했다: 글 지시에 따라 입력 이미지를 편집하는 조건부 확산 모델이며, 예시별 미세조정이나 역변환 없이 순전파 한 번으로 편집한다. 초록에는 마스크 언급이 없다.",
  },
  {
    label: "Black Forest Labs, FLUX.1 Kontext: Flow Matching for In-Context Image Generation and Editing",
    href: "https://arxiv.org/abs/2506.15742",
    note: "초록을 열어 확인했다: 생성과 편집을 한 모델에서 다루며 반복 편집에서 물체·인물 보존이 좋아졌다고 보고하고, KontextBench(1026쌍, 5개 과제)를 소개한다.",
  },
  {
    label: "Zhang et al., Adding Conditional Control to Text-to-Image Diffusion Models (ControlNet)",
    href: "https://arxiv.org/abs/2302.05543",
    note: "초록을 열어 확인했다: 사전학습한 확산 모델에 에지·깊이·분할·사람 자세 같은 공간 조건을 더하는 구조다.",
  },
  {
    label: "Lugmayr et al., RePaint: Inpainting using Denoising Diffusion Probabilistic Models",
    href: "https://arxiv.org/abs/2201.09865",
    note: "초록을 열어 확인했다: 특정 마스크 분포로 학습한 기존 방법은 처음 보는 마스크에 약하다고 지적하고, 학습한 가중치는 바꾸지 않은 채 역방향 단계만 바꿔 해결한다.",
  },
];

/** 본문 대응: model-disposition → hand-hint → mask-polarity → style-scale → routing-gate. 모든 수는 설명용 가정. */
export default function Sections() {
  return (
    <>
      <section id="model-disposition" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">같은 요청에 모델마다 일관된 성향이 있는지는 표로 가린다</h2>
        <ShortExplainer spec={VERB_DISPOSITION} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            모델 일곱 개에 동작 여섯 개면 셀 마흔두 개짜리 표가 나온다. 셀에는 같은 입력·마스크·문구·시드로 돌렸을 때 마스크 안이 얼마나 바뀌었고 밖이 얼마나 지켜졌는지를 적는다.
          </p>
          <p className="leading-7">
            행을 따라 읽으면 모델의 성향이 드러난다. 무슨 요청이든 입력을 거의 베껴 돌려주는 모델은 보수형이고, 요청보다 많이 바꾸거나 마스크 밖까지 건드리는 모델은 과잉형이다. 성향이 동작마다 뒤집히지 않고 한결같아야 라우팅의 근거가 된다.
          </p>
          <p className="leading-7">
            이 표를 믿으려면 두 가지를 먼저 고정해야 한다. 첫째는 문구다. 모델마다 잘 맞는 문장 방식이 달라서, 한 가지 문체로만 돌리면 모델의 실력과 문장이 맞았는지가 뒤섞인다. 둘째는 바닥값이다. 마스크 밖 값에서는 같은 모델의 왕복 바닥을 빼야 한다.
          </p>
          <p className="leading-7">
            바닥을 빼는 까닭과 방법은 <Link to="/cs/ai/generative-measurement-controls#roundtrip-floor">오토인코더 왕복 바닥값</Link>에서 다뤘다. 바닥이 다른 모델끼리 마스크 밖 원값을 그대로 견주면 순서가 거꾸로 나올 수 있으므로, 이 표의 밖 열에는 바닥을 뺀 값만 쓴다.
          </p>
          <p className="leading-7">
            빈 칸도 정보다. 어떤 동작에서 모든 모델이 같은 방식으로 실패한다면 그 동작은 모델을 바꾼다고 풀리는 문제가 아닐 수 있는데, 그 경우는 <Link to="/cs/ai/removal-is-not-inpainting">지우기는 인페인팅의 한 종류가 아닙니다</Link>에서 이어서 다룬다.
          </p>
        </div>
      </section>

      <section id="hand-hint" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">손으로 그은 선을 모델이 입력으로 받는지부터 확인한다</h2>
        <ShortExplainer spec={VERB_HINT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            마스크 안에 원하는 모양을 선으로 그려 주면 결과가 그 선을 따라갈까? 답은 모델에 선 같은 공간 조건을 받는 입력 경로가 있느냐에 달려 있다. ControlNet 계열은 에지·자세 같은 조건을 받도록 만들었지만, 글 지시만 받는 편집 모델에는 그런 통로가 없다.
          </p>
          <p className="leading-7">
            통로가 없는 모델에 선을 그려 넣으면 이미지의 화소로 읽힐 뿐 지시로 읽히지는 않는다. 그래서 먼저 모델 문서에서 조건 입력이 있는지 확인하고, 있더라도 효과가 있는지는 따로 잰다.
          </p>
          <p className="leading-7">
            측정은 대응 비교로 짠다. 같은 시드·문구·마스크로 힌트를 준 것과 주지 않은 것을 한 쌍으로 돌리고, 마스크 안의 선 위치에서 결과의 에지가 선과 얼마나 겹치는지 비교한다. 힌트 유무의 차분이 시드 사이의 흔들림보다 커야 효과라고 말할 수 있다.
          </p>
          <p className="leading-7">
            시드 흔들림은 같은 조건에서 시드만 바꿔 여러 번 돌려 구한다. 한 번씩만 돌린 두 장을 견주면 힌트 효과와 우연을 가릴 수 없으니, 쌍마다 시드를 여러 개 두고 평균과 퍼짐을 함께 적는다.
          </p>
        </div>
      </section>

      <section id="mask-polarity" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">마스크를 넓히는 방향은 동작마다 반대다</h2>
        <MaskExpandViz />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            교체할 때는 마스크를 물체보다 넓게 열어 줘야 새 물체의 경계가 주변과 이어질 여유가 생긴다. 거꾸로 삭제할 때는 넓힌 만큼 이웃한 것까지 함께 비워지고 만다. 같은 확장 파라미터가 한 동작에서는 꼭 필요하고 다른 동작에서는 해로운 셈이다.
          </p>
          <p className="leading-7">
            숫자로 보면 간단하다. 물체 폭이 w, 확장이 e면 마스크 폭은 w + 2e다. 물체와 이웃 사이 간격이 g일 때 e가 g보다 크면 마스크가 이웃에 닿는다. 예컨대 g = 8픽셀(가정)인 장면에서 e = 24픽셀(가정)이면 이웃 안쪽 e − g = 16픽셀(가정)까지 비워 버린다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 확장 기본값은 동작 표의 한 열로 둔다. 교체와 추가는 양수, 삭제는 0, 색 변경은 형태를 보존해야 하니 0 또는 아주 작은 값이다. 확장 값을 사용자가 직접 넘기게 두면 동작에 맞지 않는 값이 들어온다.
          </p>
          <p className="leading-7">
            적정값은 장면마다 다르므로 직접 훑어 가며 찾는다. 확장을 0부터 일정한 간격으로 늘리면서 마스크 안의 품질과 이웃 훼손을 둘 다 적고, 두 곡선이 맞바뀌는 지점 근처를 기본값 후보로 삼는다. 두 효과를 떼어 놓을 수 있다면 그렇게 하는 편이 낫다.
          </p>
          <p className="leading-7">
            마스크의 모양과 크기가 결과를 크게 좌우한다는 관찰은 문헌에도 있다. RePaint는 특정 마스크 분포로 학습한 방법이 처음 보는 마스크에 약하다고 지적한다.
          </p>
        </div>
      </section>

      <section id="style-scale" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">같은 동작의 수치도 그림체마다 척도가 다르다</h2>
        <ShortExplainer spec={VERB_STYLE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사진과 단순한 일러스트에 같은 편집을 하면 마스크 안 변화량의 크기부터 다르다. 평평한 색면이 많은 그림은 변화가 한쪽 화소에 몰려 값이 작게도 크게도 나올 수 있으므로, 절대값을 모델 사이의 임계로 쓸 수 없다.
          </p>
          <p className="leading-7">
            해법은 스타일마다 자기 기준에 대한 비율로 읽는 것이다. 변화량 D를 그 스타일의 무편집 왕복 바닥 D₀로 나눈 D/D₀(가정 표기)를 비교하면 척도 차이가 상당 부분 사라진다. 비율의 판정선은 스타일마다 대조군으로 따로 정한다.
          </p>
          <p className="leading-7">
            위험을 재는 기준도 스타일을 탄다. 분할 모델이 잡은 얼굴 마스크로 무언가를 더하면 얼굴 전체가 바뀌어 다른 인물이 될 수 있는데, 이 위험은 마스크가 크롭에서 차지하는 비율로 가늠한다. 그 비율을 넘으면 연산 전에 거절한다는 규칙에서도 직접 정할 것은 비율 값뿐이다.
          </p>
          <p className="leading-7">
            같은 인물인지는 <Link to="/cs/ai/generative-measurement-controls#identity-metric">계측기 검증</Link>의 임계값으로 판정한다. 한번 바뀐 인물은 되돌릴 수 없으니, 결과를 보여 주고 되돌리라고 하기보다 모델을 부르기 전에 막는 편이 낫다.
          </p>
        </div>
      </section>

      <section id="routing-gate" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">모델 이름은 사용자도 에이전트도 고르지 않는다</h2>
        <ShortExplainer spec={VERB_ROUTE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사용자는 동작을 말하고, 라우터가 표를 보고 그 동작을 모델과 마스크 규칙으로 바꾼다. 에이전트에게 모델을 직접 고르게 하면 이름만 알고 성향은 모른 채 고르게 된다. 그러니 선택은 사람의 기억이나 언어 모델의 인상이 아니라 표에 맡긴다는 것이 이 글의 결론이다.
          </p>
          <p className="leading-7">
            표의 한 줄에는 동작, 모델, 마스크 확장, 거절 조건이 들어간다. 요청이 들어오면 동작을 분류해, 거절 조건에 걸리면 연산 전에 되돌리고 아니면 해당 모델로 보낸다. 이때의 거절은 실패가 아니라 설계의 일부로 봐야 한다.
          </p>
          <p className="leading-7">
            라우팅에는 시간 비용이 따른다. 동작마다 다른 모델로 보내면 모델을 바꿀 때마다 가중치를 올리는 시간이 붙고, 같은 모델로 모을 수 있는 연속 편집에서는 이 비용이 사라진다. 얼마나 큰지는 장비마다 다르므로 직접 재야 한다.
          </p>
          <p className="leading-7">
            시간을 잴 때는 조건을 고정한다. 모델을 내린 직후와 연속 실행을 따로 재며, 같은 시드를 되풀이하면 그래프 캐시가 대신 답해 실제 연산 시간이 아니게 되므로 시드를 매번 바꾼다. 이 구분이 없으면 시간 열에 가짜 값이 섞인다.
          </p>
          <p className="leading-7">
            라우팅 표의 유효 기간은 모델이나 모델 설정이 바뀌면 끝난다. 새 모델을 넣을 때는 같은 마흔두 셀 설계를 다시 돌려 행을 갱신하고, 그 전까지는 이전 표를 근거로 쓰지 않는다.
          </p>
        </div>
        <div className="not-prose my-8 rounded-lg border border-dashed border-border p-4 text-base leading-7">
          <p className="mb-2 font-semibold">확인하지 못한 것</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>열어 본 것은 모두 초록 페이지뿐이며, 본문의 실험 절과 표는 읽지 못했다.</li>
            <li>모델별 최적 문구 방식, 모델 적재 시간, 마스크 확장의 적정값은 문헌 수치 없이 직접 재야 하는 값으로 남긴다.</li>
            <li>스타일별 변화량 척도 차이를 보고한 논문은 찾지 못했다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">참고한 1차 자료는 다음과 같다.</p>
          <ul>
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a> — {s.note}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
