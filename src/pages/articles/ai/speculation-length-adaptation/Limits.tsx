import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPEC_CONTROLS, SPEC_LIMITS, SPEC_SCOPE } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "DSDE 논문, arXiv 2509.01083 (HTML 판)",
    href: "https://arxiv.org/html/2509.01083",
    note: "KL 발산 분산의 비(WVIR, 창 10과 30, 가중치 0.85), 요청별 길이 갱신식, 배치 상한(평균), 평가 조건(8×A100 80GB, 모델 쌍 둘, 데이터셋 8종)과 평균 완료 시간, 엔트로피 상관(−0.339), 한계. 수치는 모두 저자 평가",
  },
  {
    label: "이 블로그 · 추측 디코딩의 확률 복원과 동적 깊이",
    href: "/cs/ai/vllm-spec-decode#dynamic-policy",
    note: "vLLM의 동적 깊이가 배치 크기로 사용자 표를 조회하는 구현임을 코드에서 확인한 절",
  },
];

/** 본문 대응: other-controls → limits → verified-scope → prediction-questions. 숫자는 ../../speculation-length-adaptation.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="other-controls" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 길이를 정하는 신호는 하나가 아니라 여러 갈래다</h2>
        <ShortExplainer spec={SPEC_CONTROLS} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 문제를 푸는 방식은 어떤 신호를 읽느냐로 갈린다. 배치 크기를 읽으면 부하가 큰 때 추측을 줄이는 표가 되고, 초안 모델의 확신을 읽으면 후보를 쓰다 중간에 멈추는 방식이 되며, 검증 뒤의 분포 차이를 읽으면 이 글의 방법이 된다.
          </p>
          <p className="leading-7">
            vLLM의 동적 깊이는 첫째에 해당한다. 고정한 소스에서 이번에 배정한 요청 수로 사용자가 넣은 표를 조회할 뿐, 수락률을 배워 K를 계산하는 분기는 아니다. 구현은 <Link to="/cs/ai/vllm-spec-decode#dynamic-policy">추측 디코딩 글의 동적 깊이 절</Link>에서 자세히 다룬다.
          </p>
          <p className="leading-7">
            두 방식이 겨누는 문제는 서로 다르다. 배치 크기 표는 GPU가 가득 찼을 때 검증이 비싸지는 문제를, 분포 차이 방식은 요청마다 후보가 맞는 정도가 다른 문제를 겨냥하므로 하나가 다른 하나를 대신하지 못하고 함께 쓸 수도 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="후보를 쓰는 도중에 멈추는 방식과는 무엇이 다른가?"
          preview="초안 모델의 확신으로 후보 쓰기를 멈추는 방식은 검증 전의 신호를, 이 글의 방식은 검증 뒤의 신호를 쓴다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              초안 모델의 확신이 문턱 아래로 떨어지면 후보 쓰기를 거기서 멈추는 방식을 생각할 수 있다. 후보를 쓰는 도중에 길이가 정해지므로 낭비를 곧바로 아끼지만, 신호가 3절의 약한 상관(−0.339)에 기대고 문턱도 따로 정해야 한다.
            </p>
            <p className="leading-7">
              비교 방법 하나(AdaEDL)와는 평균 완료 시간이 13.83초 대 13.97초로 가까웠다(온도 0, 저자 평가). 그 방법의 내부는 이 글이 열어 확인하지 못했으므로 위 설명은 일반적인 방식에 대한 것이고 그 방법의 설명이 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="limits" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이득은 최적 고정값에 가깝다는 데까지이고, 한 걸음 늦는 신호가 한계다</h2>
        <ShortExplainer spec={SPEC_LIMITS} />
        <div className={PROSE}>
          <p className="leading-7">
            논문의 대표 수치(온도 0, 데이터셋 8종 평균, 저자 평가)는 추측 없음 38.41초, 데이터셋마다 미리 찾은 최적 고정 길이 13.44초, 이 방법 13.97초다. 최적 고정값보다 (13.97 − 13.44) ÷ 13.44 ≈ 3.9퍼센트 느리지만, 데이터셋당 약 2.7시간의 사전 탐색 없이 얻은 값이다.
          </p>
          <p className="leading-7">
            이득의 성격은 정확히 읽어야 한다. 이 방법이 내세우는 것은 최적 고정값을 이긴다는 점이 아니라 탐색 없이 그 근처에 닿는다는 점이다. 온도 1에서는 최적 고정 18.02초에 이 방법 19.19초로 차이가 6.5퍼센트까지 벌어졌고, 저자들은 이를 표집의 잡음으로 설명한다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 신호가 검증 뒤에 나오므로 급변에는 한 걸음 늦고, 토큰 하나를 맞히는 상관은 약하다. 길이를 바꾸면 매 걸음 그래프를 다시 잡아야 해서, 저자들은 실험도 CUDA 그래프 없이(eager 모드) 돌렸다.
          </p>
          <p className="leading-7">
            저자들 스스로 이 방법을 개념 증명이라 부르며 신호를 다듬는 일을 남겨 두었다. 대표 수치는 평균 완료 시간이라 꼬리 지연(가장 느린 요청들)이 줄었는지는 이 글이 확인하지 못했고, 꼬리를 줄이는 것이 목적이면 직접 재야 한다.
          </p>
        </div>
      </section>

      <section id="verified-scope" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={SPEC_SCOPE} />
        <div className={PROSE}>
          <p className="leading-7">
            방법의 식과 수치는 아래 논문의 HTML 판을 2026-12-24에 직접 열어 읽은 것이다. 수락 확률 0.9·0.5, 후보 비용 0.1, 검증 1.2, WVIR과 μ의 값은 설명을 위해 구성한 가정이고 측정이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              {s.href.startsWith("/") ? <Link to={s.href} className="underline">{s.label}</Link> : <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>}
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것은 KL 발산을 어느 분포 기준으로 계산하는지, 길이를 정수로 바꾸는 규칙, 길이가 엇갈린 배치를 구현이 정확히 어떻게 묶는지다. 본문 요약만 읽어서는 알 수 없었고, 논문 본문 표의 한 수치(저확률 조건의 상대 지연)는 본문과 표가 어긋나 인용하지 않았다.
          </p>
          <p className="leading-7">
            논문의 코드를 실행하거나 서버에서 재현하지도 않았다. 이 글의 계산 장부는 식의 동작을 손으로 따라가 보는 용도라서 논문의 실험 결과를 대신하지 못한다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            잡담 요청(α=0.5)을 K=8에서 K=3으로 줄이면 속도 비는 얼마가 될까? (답: 1.875 ÷ 1.5 = 1.25배, 2절)
          </p>
          <p className="leading-7">
            WVIR 1.0, μ 0.2인 요청의 K는 얼마일까? (답: SF = e^0.4 − 1 = 0.4918, (1 − 0.4918) × 6 + 2 ≈ 5.05, 4절)
          </p>
          <p className="leading-7">
            배치 상한이 평균이라서 생기는 손해는 무엇일까? (답: 가장 잘 맞는 요청의 후보가 잘려 그 요청의 확정 수가 줄어든다, 5절)
          </p>
          <p className="leading-7">
            온도 1에서 이 방법은 최적 고정값보다 몇 퍼센트 느렸을까? (답: (19.19 − 18.02) ÷ 18.02 ≈ 6.5퍼센트, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
