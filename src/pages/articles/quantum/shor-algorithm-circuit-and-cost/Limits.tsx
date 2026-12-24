import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "arXiv:2505.15917 · Gidney, 2048비트 RSA를 100만 미만의 잡음 큐비트로(2025-05-21)",
    href: "https://arxiv.org/abs/2505.15917",
    note: "2026-12-24 초록과 HTML 본문 일부 확인. 초록은 100만 미만·1주 미만과 장치 가정을, 본문 표 5와 3.1·3.2절은 Toffoli 6.5×10⁹, 논리 1,399, 덧셈 Toffoli n−1을 밝힘. 본문은 앞쪽 약 절반(175,462자 중 100,000자)만 읽음",
  },
  {
    label: "arXiv:1905.09749 · Gidney, Ekerå, 2천만 큐비트로 8시간(2019)",
    href: "https://arxiv.org/abs/1905.09749",
    note: "2026-12-24 초록 확인. 논리 큐비트와 Toffoli의 n에 대한 식, 장치 가정. 2025년 추정서 서론은 같은 논문을 약 30억 Toffoli로 인용",
  },
  {
    label: "arXiv:2611.08907 · Sharma, Lau, Shared Lookups and Lazy Residues(2026-11)",
    href: "https://arxiv.org/abs/2611.08907",
    note: "2026-12-24 초록만 확인. 1,450/2,050 논리 큐비트에서 2.99×10⁹/1.35×10⁹ Toffoli, 샘플 8회 평가와 외삽이라는 한계를 저자가 적음. 독립 검토는 확인하지 못함",
  },
  {
    label: "arXiv:quant-ph/9508027 · Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms",
    href: "https://arxiv.org/abs/quant-ph/9508027",
    note: "원 논문. 이 글의 연분수·이산로그 계산은 표준 구성을 N=21과 mod 7에 직접 적용한 것이고 원문 본문을 새로 읽지는 않음",
  },
];

/** 본문 대응: 8(records) → 9(sources) → review(prediction-questions). 숫자는 ../shor-algorithm-circuit-and-cost.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="records" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 작은 수의 인수분해 시연은 큐비트 진척의 지표로 읽기 어렵습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            양자 인수분해가 15나 21까지 시연됐다는 기사를 만나면 크기를 키워 가는 진척으로 읽기 쉽습니다. 이 글의 계산으로 보면 수가 작을수록 회로가 거듭제곱 비용 구조에서 벗어나 있어서, 수의 크기가 장치의 능력을 거의 말해 주지 않습니다.
          </p>
          <p className="leading-7">
            N=15에서 밑 2의 곱셈을 보면 4비트 수 y에 2를 곱해 15로 나눈 나머지는 비트를 한 칸 왼쪽으로 돌린 것과 같습니다(6 = 0110은 1100 = 12, 8 = 1000은 0001 = 1). 밑 4는 두 칸 돌리는 것입니다.
          </p>
          <p className="leading-7">
            그러면 덧셈기도 Toffoli 쇠사슬도 없이 비트 자리 바꾸기만으로 거듭제곱이 끝납니다. 앞 절의 n³ 구조는 15에서 나타나지 않고, 21은 2를 곱해도 비트 회전이 되지 않아(2 × 11 = 22 → 1) 이 요령이 통하지 않습니다.
          </p>
          <p className="leading-7">
            그래서 기록을 읽는 질문이 달라집니다. 어떤 밑을 썼는지, 회로가 답을 알고 줄인 것인지 일반 N에 쓸 수 있는 구성인지, 오류 정정 없이 물리 큐비트 그대로인지, 논리 큐비트라면 논리 오류율이 얼마인지를 봅니다. 큐비트 수가 아니라 논리 오류율과 논리 큐비트 수가 지표입니다.
          </p>
          <p className="leading-7">
            RSA-2048까지의 거리는 앞 절의 표가 말합니다. 논리 큐비트 약 1,400개가 수십억 Toffoli를 오류 없이 돌려야 하는데, 이 조건을 뺀 큐비트 수 문장은 비용의 한 쪽만 본 것입니다. 오류 정정이 갖춰지면 작은 수와 큰 수의 차이는 회로 크기의 문제로 바뀝니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            추정서의 숫자는 아래 자료를 2026-12-24에 열어 확인한 값이고 모두 저자의 평가입니다. N=21의 연분수·재시도·이산로그 예는 직접 계산하고 스크립트로 검산한 이상적 회로의 값이며 장치에서 측정한 값이 아닙니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 있습니다. 장치에서 15와 21을 인수분해했다는 공개 시연의 세부와 축약 회로를 비판하는 논문은 원문을 열지 못해 평가하지 않았습니다. 2024년 나머지 수 체계 추정의 정확한 논리 큐비트 수와 2012년 전후의 큐비트 추정도 직접 확인하지 못해 표에서 뺐습니다.
          </p>
          <p className="leading-7">
            큰 N에서의 연분수 복원 성공 확률과 밑 선택의 성공 확률 하한은 교재의 일반 결과라 이 글에서는 N=21 계산으로만 보였습니다. 모듈러 줄이기와 제어 비용을 넣은 정확한 비용 식은 다루지 않았습니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="오류 정정 위의 비용 환산, 짧은 지수 변형의 후처리, 나머지 수 체계의 세부는 범위 밖입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Toffoli를 물리 큐비트와 벽시계 시간으로 바꾸는 일은 오류 정정 글의 몫입니다. 짧은 지수를 여러 번 쓰는 변형이 격자 후처리를 쓰는 이유와, 소수 여럿의 나머지로 계산하는 방법의 세부도 다루지 않았습니다. 큰 그림은 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#comparison">위험 글의 9절</Link>을 보세요.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            N=21, 밑 2에서 측정값 171이 나오면 첫 후보와 최종 주기는 무엇일까요? (답: 171/512에서 후보 3은 2³ = 8이라 실패하고 2배인 6이 맞습니다, 4절)
          </p>
          <p className="leading-7">
            밑 5로 돌리면 어떻게 될까요? (답: 주기 6을 얻어도 5³ = 125 ≡ 20 ≡ −1이라 최대공약수가 1과 21이 되어 밑을 바꿔 다시 합니다, 4절)
          </p>
          <p className="leading-7">
            인수분해할 수가 1,024비트에서 2,048비트로 두 배가 되면 교재식 Toffoli 수는 몇 배가 될까요? (답: 2n³이므로 8배, 5절)
          </p>
          <p className="leading-7">
            레지스터를 256칸으로 줄이면 N=21의 복원이 왜 위험할까요? (답: 오차 1/512가 한계 1/882보다 커져 근처의 분수가 둘 이상일 수 있습니다, 3절)
          </p>
          <p className="leading-7">
            mod 7에서 3^x = 6의 측정 쌍이 (5, 3)이면 x는 얼마일까요? (답: 5x + 3 ≡ 0 (mod 6)에서 x = 3, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
