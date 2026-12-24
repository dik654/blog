import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "arXiv 2511.05465, 98큐비트 이온 장치", href: "https://arxiv.org/abs/2511.05465", note: "초록. 98큐비트, 1큐비트 2.5×10⁻⁵, 2큐비트 7.9×10⁻⁴, 준비·측정 4.8×10⁻⁴, 바륨 이온 QCCD 구조" },
  { label: "arXiv 2604.25987, 원자 2큐비트 게이트", href: "https://arxiv.org/abs/2604.25987", note: "초록. 99.854%, 손실을 걸러 내면 99.941%, 10시간 안정" },
  { label: "arXiv 2403.12021, 원자 6,100개 배열", href: "https://arxiv.org/abs/2403.12021", note: "초록. 약 12,000 자리에 6,100개 넘게, 결맞음 12.6초(게이트 실험 아님)" },
  { label: "arXiv 2503.14798, 트랜스몬 수명", href: "https://arxiv.org/abs/2503.14798", note: "초록. 탄탈 막과 고저항 실리콘 기판, T1 최대 1.68 ms" },
  { label: "arXiv 2410.15590, 300 mm 공정 스핀 큐비트", href: "https://arxiv.org/abs/2410.15590", note: "초록. 2큐비트 소자, 연산 99% 초과, 준비·측정 99.9% 초과, T1 6.3 s, T2 메아리 803 µs" },
  { label: "arXiv 2404.17570, 광자 플랫폼", href: "https://arxiv.org/abs/2404.17570", note: "초록. 99.98%, 99.50%, 99.22%, 99.72%, 손실 제외" },
  { label: "arXiv 2502.12252, 위상 큐비트 로드맵", href: "https://arxiv.org/abs/2502.12252", note: "초록. 네 세대 장치 계획, 실험 결과가 아닌 로드맵" },
  { label: "arXiv 2603.28846, 256비트 타원곡선 추정서", href: "https://arxiv.org/abs/2603.28846", note: "초록. 빠른 시계와 느린 시계 구분, 초전도에서 분 단위·50만 미만 큐비트. 느린 시계 시간은 초록에 없음" },
  { label: "arXiv 2605.03951, 원자 모듈형 추정서", href: "https://arxiv.org/abs/2605.03951", note: "초록. 약 50만 큐비트, 단일 모듈보다 약 10% 길다는 상대값뿐" },
  { label: "arXiv 2408.13687, 표면 부호 문턱 아래 실험", href: "https://arxiv.org/abs/2408.13687", note: "초록. 한 주기 1.1 µs" },
];

/** 본문 대응: 6(reading) → 7(sources) → review(prediction-questions). 숫자는 ../qubit-hardware-metrics-and-platforms.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="reading" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 큐비트 N개 발표를 만나면 이 순서로 묻습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            먼저 이 숫자가 칩이 가진 전체 개수인지, 함께 동작시킨 개수인지를 묻습니다. 6,100개 원자를 가두고 유지 시간을 잰 실험과 그중 일부로 게이트를 건 실험은 다른 일입니다.
          </p>
          <p className="leading-7">
            둘째로 2큐비트 게이트 오류를 최고 쌍의 값으로 말하는지 칩 전체 평균으로 말하는지 묻습니다. 평균을 말하는 논문도 있고 가장 좋은 쌍을 고르는 발표도 있어 같은 단위로 비교하려면 이 구분이 먼저입니다.
          </p>
          <p className="leading-7">
            셋째로 연결이 어떻게 되는지, 넷째로 한 주기가 얼마인지를 묻습니다. 그리고 마지막으로 회사의 발표라면 누가 어떤 조건에서 쟀는지와 독립 재현이 있는지를 봅니다. 이 글의 수치는 전부 논문 저자들이 밝힌 조건의 값이고 저는 재현하지 않았습니다.
          </p>
          <p className="leading-7">
            이 지표 다섯 개는 다음 글들의 입력이 됩니다. 오류율과 시계 속도는 오류 정정이 얼마나 많은 큐비트를 먹는지를 정하고, 그 계산은 <Link to="/cs/quantum/quantum-error-correction-surface-code">양자 오류 정정</Link>에서 이어집니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 모두 2026-12-24에 직접 열어 확인했고, 초록만 읽은 것은 초록이라고 적었습니다. 수치는 2026-12 기준의 논문 보고값입니다.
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
            확인하지 못한 것이 있습니다. 이온과 실리콘 스핀의 한 주기 시간, 광자 방식의 논리 큐비트 시연 유무, 냉동기 냉각 능력과 배선 수의 구체 수치, 위상 큐비트를 둘러싼 2026년 논평과 반박의 원문은 열어 보지 못해 본문에 쓰지 않았습니다.
          </p>
          <p className="leading-7">
            한 공급자의 이온 2큐비트 충실도 99.99% 초과 주장과 초전도 칩의 T1 평균, 게이트 충실도 공개값도 원문을 열지 못해 쓰지 않았습니다. 위협의 모양이 방식에 따라 갈린다는 설명은 확인된 시간 차이에서 이끌어 낸 추론이고 어느 추정서의 결론이 아닙니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2큐비트 오류가 3×10⁻⁴라면 문턱 1%의 몇 분의 1일까요? (답: 10⁻² ÷ 3×10⁻⁴ ≈ 33배, 3절)
          </p>
          <p className="leading-7">
            한 주기가 2 ms인 원자 장치에서 결맞음 12.6초는 몇 주기일까요? (답: 6,300, 3절)
          </p>
          <p className="leading-7">
            빠른 시계에서 3일 걸리는 계산이 같은 구조의 느린 시계(1,000배)에서는 얼마나 걸릴까요? (답: 3,000일, 약 8.2년, 5절)
          </p>
          <p className="leading-7">
            큐비트 1,000개 기사에서 되물을 네 가지는 무엇일까요? (답: 오류율, 결맞음/주기, 연결, 속도, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
