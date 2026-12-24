import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "arXiv:quant-ph/9508027 · Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms",
    href: "https://arxiv.org/abs/quant-ph/9508027",
    note: "QFT를 주기 찾기에 쓰는 원 논문. 이 글은 원문 본문을 직접 읽지 않았고 위험 글이 인용한 범위만 가져왔습니다",
  },
  {
    label: "arXiv:1905.09749 · Gidney, Ekerå, 2048비트 RSA 추정(초록)",
    href: "https://arxiv.org/abs/1905.09749",
    note: "2026-12-24 초록 확인. 큐비트·Toffoli 식과 장치 가정. QFT 비용 자체는 이 논문이 아니라 일반 교재의 계산입니다",
  },
];

/** 본문 대응: 7(uses) → 8(sources) → review(prediction-questions). 숫자는 ../quantum-fourier-transform-and-phase-estimation.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="uses" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. QFT는 빠른 FFT가 아니고, 봉우리가 몇 개 안 되는 입력에서 위치 하나를 뽑는 도구입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            n=30이면 FFT는 약 3.2 × 10¹⁰ 연산, QFT는 회전 435개라는 앞 절의 표는 오해를 부르기 쉽습니다. QFT가 만든 2³⁰개의 진폭은 하나씩 읽을 수 없고, 측정하면 봉우리 하나가 표본으로 나올 뿐입니다.
          </p>
          <p className="leading-7">
            그래서 음성이나 이미지 신호를 QFT로 더 빨리 처리하는 용도로는 쓸 수 없습니다. 입력을 양자 상태로 올리는 일 자체가 비용이고, 결과 전체를 읽는 일도 불가능하기 때문입니다.
          </p>
          <p className="leading-7">
            쓸모가 있는 입력은 봉우리가 몇 개뿐이어서 표본 몇 개로 위치가 정해지는 경우입니다. 반복 간격을 찾는 Shor, 게이트의 고유 위상을 읽는 위상 추정, 이를 이용해 분자 에너지를 읽는 화학 계산이 같은 구조를 씁니다.
          </p>
          <p className="leading-7">
            한계는 하나 더 있습니다. 위상 추정은 U의 고유 상태를 준비할 수 있어야 정확하고, 화학에서는 바닥 상태와 충분히 겹치는 시작 상태를 만드는 일이 어려운 분자가 있습니다. Shor는 입력 1이 모든 고유 상태의 균등한 겹침이라 이 문제를 비켜 갑니다.
          </p>
          <p className="leading-7">
            다음 글은 이 변환 앞에 오는 가장 비싼 부분, 곧 지수가 겹쳐 있는 채로 거듭제곱을 계산하는 회로와 측정값에서 주기를 복원하는 연분수를 다룹니다. <Link to="/cs/quantum/shor-algorithm-circuit-and-cost">Shor 알고리즘의 회로와 비용</Link>으로 이어 가세요.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            8칸 예와 φ=1/16의 확률은 식으로 직접 계산하고 계산 스크립트로 한 번 더 검산한 값(2026-12-24)입니다. 장치에서 측정한 값이 아니라 이상적인 무잡음 회로의 값입니다.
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
            확인하지 못한 것이 있습니다. 세는 큐비트를 몇 개 더 두면 성공 확률이 얼마가 되는지의 정확한 식과, 근사 QFT에서 생략해도 되는 회전의 기준은 교재·논문 원문을 열지 못해 쓰지 않았습니다. QFT 회로의 구조(큐비트마다 H와 조건부 회전)는 널리 알려진 표준 구성입니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="오류 정정 위에서의 QFT 비용, 큐비트 연결 제약, 세는 큐비트를 하나로 줄여 반복 측정하는 변형은 범위 밖입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              회전 각도가 아주 작은 조건부 게이트를 실제 오류 정정 부호 위에서 만드는 비용, 칩의 큐비트 연결 때문에 생기는 SWAP 추가분, 세는 큐비트를 한 개로 줄여 반복 측정하는 변형은 다루지 않았습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            8칸 입력이 0, 4번에만 진폭을 갖는 주기 4라면 봉우리는 어느 칸일까요? (답: 8 ÷ 4 = 2의 배수인 0, 2, 4, 6번, 2절)
          </p>
          <p className="leading-7">
            입력을 한 칸 밀면 봉우리의 확률은 바뀔까요? (답: 자리와 확률은 그대로이고 부호만 바뀝니다, 3절)
          </p>
          <p className="leading-7">
            큐비트 10개 QFT에 필요한 조건부 회전은 몇 개일까요? (답: 10 × 9 ÷ 2 = 45개, 4절)
          </p>
          <p className="leading-7">
            U가 S 게이트(90°)이면 φ와 3비트 측정 결과는 무엇일까요? (답: φ=1/4이므로 010, 5절)
          </p>
          <p className="leading-7">
            φ=1/16을 3비트로 재면 한 번에 정답 눈금 둘 중 하나가 나올 확률은 얼마일까요? (답: 0.411 + 0.411 = 0.82, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
