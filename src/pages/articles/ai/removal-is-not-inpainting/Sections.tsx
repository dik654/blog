import ShortExplainer from "@/components/viz/ShortExplainer";
import { REMOVE_ABSENCE, REMOVE_PROPAGATION, REMOVE_CONTRACT, REMOVE_TWO_STAGE, REMOVE_GATE } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import StrengthSweepViz from "./viz/StrengthSweepViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Suvorov et al., Resolution-robust Large Mask Inpainting with Fourier Convolutions (LaMa)",
    href: "https://arxiv.org/abs/2109.07161",
    note: "초록을 열어 확인했다: 이미지 전체를 보는 푸리에 합성곱과 수용 영역이 넓은 지각 손실을 큰 마스크로 학습하며, 주기적 구조와 학습 때보다 높은 해상도에도 일반화한다고 보고한다.",
  },
  {
    label: "Winter et al., ObjectDrop: Bootstrapping Counterfactuals for Photorealistic Object Removal and Insertion",
    href: "https://arxiv.org/abs/2403.18818",
    note: "초록을 열어 확인했다: 기존 확산 편집이 그림자·반사·가림 같은 물리적 영향을 놓치는 문제를, 물체를 빼기 전과 후를 찍은 반사실 데이터로 미세조정해 푼다.",
  },
  {
    label: "Jiang et al., SmartEraser: Remove Anything from Images using Masked-Region Guidance",
    href: "https://arxiv.org/abs/2501.08279",
    note: "초록을 열어 확인했다: 마스크 영역을 입력에서 지우고 채우는 방식은 가려진 내용을 몰라 불안정하다고 지적하고, 마스크 영역을 입력에 남겨 안내로 쓰는 방법을 제안한다.",
  },
  {
    label: "Lugmayr et al., RePaint: Inpainting using Denoising Diffusion Probabilistic Models",
    href: "https://arxiv.org/abs/2201.09865",
    note: "초록을 열어 확인했다: 조건 없이 학습한 DDPM을 사전분포로 삼아, 알려진 영역의 내용에 맞춰 역방향 단계만 조정해 채운다.",
  },
];

/** 본문 대응: absence-not-drawable → propagation(strength-cliff) → tool-contract → two-stage-rejected → remove-gate. 모든 수는 설명용 가정. */
export default function Sections() {
  return (
    <>
      <section id="absence-not-drawable" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">디노이저에게 마스크를 채우라고 하면 채운다</h2>
        <ShortExplainer spec={REMOVE_ABSENCE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            확산 모델은 잡음 낀 이미지에서 잡음을 걷어 내는 디노이저를 되풀이해 이미지를 만든다. 인페인팅에서는 마스크 밖을 알려 주고 마스크 안의 잡음을 걷어 내게 하므로, 걷어 낸 결과는 늘 무언가의 모양을 띤다.
          </p>
          <p className="leading-7">
            RePaint가 이 구조를 잘 보여 준다. 알려진 영역의 내용에 맞춰 역방향 단계를 조정해 마스크 안을 채우는 방식이다. 초록만으로는 알 수 없지만, 목표가 마스크를 채우는 것이니 비워 둔 채 끝나는 길은 없다고 읽는 편이 자연스럽다.
          </p>
          <p className="leading-7">
            "배경을 그려라" 같은 문구를 주면 나아질 것 같지만 이것도 그리는 일이다. 배경 문구를 줘도 모델이 배경 위에 배경처럼 보이는 물체를 얹는 일이 생긴다. 문구는 무엇을 그릴지 바꿀 뿐, 그리지 않게 만들지는 못한다.
          </p>
          <p className="leading-7">
            이 가설을 직접 확인하려면 확산 쪽에 가장 유리한 조건을 줘야 한다. 모델 여러 개와 마스크 크기 여러 개를 두고 문구는 비우기·배경 지시·부정 문구로 나눈 뒤, 결과에 새 물체가 생겼는지 눈으로 표시해 모델과 문구를 가로지르는 공통 실패가 있는지 본다.
          </p>
          <p className="leading-7">
            판정기도 조심해야 한다. 새 물체가 있는지를 자동으로 재는 도구가 있다면, 먼저 답을 아는 입력(물체가 분명히 있는 그림과 없는 그림)에서 맞게 답하는지 확인한다. 그러지 못하면 사람 눈 판정과 마스크 밖 변화량만 근거로 삼는다.
          </p>
        </div>
      </section>

      <section id="propagation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">물건을 지어낼 방법이 없다는 것이 곧 능력이다</h2>
        <ShortExplainer spec={REMOVE_PROPAGATION} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            LaMa 계열은 지우기에 맞는 구조를 지녔다. 푸리에 합성곱 덕분에 마스크가 커도 한 층에서 이미지 전체의 정보를 볼 수 있고, 큰 마스크로 학습해 주변 구조를 마스크 안으로 이어 가는 일에 특화되어 있다.
          </p>
          <p className="leading-7">
            이 모델은 문구를 받지 않으니 그릴 대상을 정할 방법이 없다. 지어낼 수 없다는 제약이 바로 지우기에 쓸 수 있는 까닭이고, 같은 까닭으로 새 물체를 원할 때는 쓸 수 없다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 마스크가 넓거나 주변이 복잡하면 이어 채운 질감이 뭉개지거나 반복 무늬가 보일 수 있다. ObjectDrop이 지적하듯 지운 물체의 그림자와 반사가 남으면 지운 흔적이 되므로, 마스크가 그 영향까지 덮어야 한다.
          </p>
        </div>
        <h3 id="strength-cliff" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
          세기 손잡이에 중간이 없는 지점이 있다
        </h3>
        <div className={PROSE}>
          <p className="leading-7">
            확산 기반 편집에는 원본에서 얼마나 멀리 떠날지 정하는 세기(노이즈를 얼마나 섞고 시작하느냐)라는 연속 손잡이가 있다. 낮으면 원본의 물체가 남고 높으면 새 물체가 생겨서, 그 사이에 "깨끗이 지워진" 구간이 아예 없을 수도 있다.
          </p>
          <p className="leading-7">
            확인하려면 훑어야 한다. 세기를 0에서 1까지 같은 간격으로 열 지점(가정) 정도 잡고 지점마다 같은 시드로 돌려, 원래 물체가 남았는지와 새 물체가 생겼는지를 따로 표시한다. 두 표시가 함께 비는 지점이 한 번도 없다면 그 모델에는 지우기에 쓸 세기가 없는 것이다.
          </p>
        </div>
        <StrengthSweepViz />
        <div className={PROSE}>
          <p className="leading-7">
            마스크 확장도 같은 방식으로 훑는다. 확장을 키울수록 이웃이 지워지는 오류와 그림자가 남는 오류가 맞바뀌므로 둘을 따로 적는다. 배경 방향은 <Link to="/cs/ai/masked-edit-verb-routing#mask-polarity">편집 동작과 모델 라우팅</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            측정 도구의 한계는 <Link to="/cs/ai/generative-measurement-controls#instrument-controls">계측기 검증</Link>에서 다룬다. 훑은 결과를 숫자 하나로 줄이기 전에, 그 숫자가 같은 입력의 대조군에서 맞게 답하는지부터 확인하자.
          </p>
        </div>
      </section>

      <section id="tool-contract" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">무엇을 그릴지 말하지 않는 것이 작동하는 까닭</h2>
        <ShortExplainer spec={REMOVE_CONTRACT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            제거 모델을 도구로 만들 때 가장 중요한 결정은 프롬프트를 받지 않는 것이다. 설명을 넣을 칸이 없으면 기능이 빠진 것처럼 보이지만, 이 모델을 지우기에 쓸 수 있는 까닭이 바로 그 통로가 없다는 데 있다.
          </p>
          <p className="leading-7">
            칸을 만들어 두면 호출하는 쪽이 채운다. 채운 설명이 소리 없이 무시되면 거짓 인자가 되고, 배선을 다른 모델로 바꿔 설명을 전달하는 순간 처음의 문제로 돌아간다.
          </p>
          <p className="leading-7">
            두 번째 결정은 마스크 확장의 기본값을 0으로 두는 것이다. 교체에서는 열어 줘야 좋은 값이 지우기에서는 이웃을 지우는 값이 된다. 이름이 같은 파라미터가 한 동작에서는 필수이고 다른 동작에서는 금지라서, 두 동작은 같은 도구에 담을 수 없다.
          </p>
          <p className="leading-7">
            세 번째는 잘못 들어온 요청을 넘기는 방식이다. 지우려는 요청이 인페인팅 도구로 가면 연산 전에 제거 도구로 돌려보내고, 거꾸로 이 도구가 할 수 없는 요청에는 못 한다고 답한다. 말없이 최선을 다하는 것보다 계약을 밝히는 편이 낫다.
          </p>
        </div>
      </section>

      <section id="two-stage-rejected" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">싼 모델로 지우고 다시 그리는 조합은 게이트 셋으로 거른다</h2>
        <ShortExplainer spec={REMOVE_TWO_STAGE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            그럴듯한 대안으로 두 단계 방식이 있다. 싼 제거 모델로 지운 뒤 확산 모델로 이음새를 다듬으면 빠르고 자연스러울 것처럼 보인다. 이런 조합은 직관이 아니라 게이트로 판정한다.
          </p>
          <p className="leading-7">
            첫 게이트는 마스크 밖이다. 2단계의 확산 정제가 마스크 밖까지 다시 그리면 바닥값을 넘어 변하므로, 제거 단독과 조합의 마스크 밖 변화에서 각자의 바닥을 뺀 값을 견준다.
          </p>
          <p className="leading-7">
            둘째는 마스크 안이다. 정제 단계가 지워진 자리에 물체를 다시 그리면 문제가 되돌아오니, 새 물체가 생겼는지를 따로 본다. 셋째는 이음새로, 정제를 마스크 경계의 얇은 띠에만 묶었을 때에도 이점이 남는지 본다.
          </p>
          <p className="leading-7">
            세 게이트 중 하나라도 조합이 단독보다 나아지지 않으면 그 단계는 비용만 더하므로 기각한다. 제거 단독이 이미 게이트를 통과했다면 정제를 더할 까닭이 없다.
          </p>
        </div>
      </section>

      <section id="remove-gate" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">모델을 바꾸기 전에 도구의 종류부터 의심한다</h2>
        <ShortExplainer spec={REMOVE_GATE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지우기가 실패하면 모델을 바꾸고 문구를 고치고 세기를 만지기 쉽다. 그보다 먼저, 이 도구가 애초에 비우는 일을 하도록 만든 종류인지를 물어야 한다. 채우도록 만든 도구라면 어떤 손잡이를 돌려도 같은 곳으로 돌아온다.
          </p>
          <p className="leading-7">
            점검에서는 세 가지를 차례로 보는데, 도구 입력에 설명 칸이 있는지, 모델과 문구를 바꿔도 실패가 같은 모양인지, 마스크 확장과 세기를 훑었을 때 깨끗이 지워지는 구간이 있는지가 그것이다. 앞의 둘이 그렇다면 도구 종류를 바꾼다.
          </p>
          <p className="leading-7">
            도구를 바꿨다면 새 도구도 계약대로 쓰고, 결과는 눈 판정과 바닥을 뺀 마스크 밖 변화로 검증한다. 동작 분류와 모델 선택은 <Link to="/cs/ai/masked-edit-verb-routing">편집 동작과 모델 라우팅</Link>에서 다룬다.
          </p>
        </div>
        <div className="not-prose my-8 rounded-lg border border-dashed border-border p-4 text-base leading-7">
          <p className="mb-2 font-semibold">확인하지 못한 것</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>열어 본 것은 모두 초록 페이지뿐이며, 논문 본문의 실험 절은 읽지 못했다.</li>
            <li>문구·부정 문구가 확산 인페인팅의 새 물체 생성을 얼마나 막는지는 문헌 수치를 확인하지 못했으므로 직접 재야 할 것으로 남긴다.</li>
            <li>세기 절벽과 마스크 확장 곡선의 위치는 모델마다 달라서 일반적인 수치를 적지 않았다.</li>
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
