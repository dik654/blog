import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CURVES_SHORT } from "./viz/curves.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "arXiv 2505.15917, RSA-2048 추정서(2025-05)", href: "https://arxiv.org/html/2505.15917", note: "초록과 HTML 본문 앞 10만 자. 1,280×430, 131×1,352, 7×18, 897,864, 논리 1,537(본문)과 1,399(표), 12.07시간, 9.2회, 4.96일, 가정 0.1%·1 µs·10 µs. 뒷부분 75,000자는 읽지 않음" },
  { label: "arXiv 1905.09749, 2019년 추정서", href: "https://arxiv.org/abs/1905.09749", note: "초록. 약 2,000만 큐비트, 약 8시간, 같은 가정, 시공간 부피가 이전의 약 100분의 1" },
  { label: "arXiv 2602.11457, qLDPC 설계(2026-02)", href: "https://arxiv.org/html/2602.11457", note: "초록과 본문 앞 10만 자. 10만 미만, 한 달(1 µs 주기), 81개 처리 장치와 약 100만 큐비트의 세 달(1 ms·10⁻⁴), 실시간 디코더는 범위 밖. 뒷부분 약 48,000자는 읽지 않음" },
  { label: "arXiv 2605.03951, 원자 모듈식(2026-05)", href: "https://arxiv.org/abs/2605.03951", note: "초록. 약 50만, 벨 쌍 초당 10⁵개, 측정 1 ms, 단일 모듈보다 약 10% 더 걸림. 실행 시간 절댓값은 초록에 없음" },
  { label: "arXiv 2611.08907, 조회표 공유(2026-11)", href: "https://arxiv.org/abs/2611.08907", note: "초록. 논리 1,450개에 Toffoli 약 2.99×10⁹, 100만 미만과 약 2.7일. 독립 검토는 확인하지 못함" },
  { label: "한 공급자의 양자 로드맵 페이지", href: "https://www.ibm.com/roadmaps/quantum/", note: "2029년 약 200큐비트·1억 게이트, 2033년 이후 약 2,000큐비트·10억 게이트를 목표로 적고 변경 또는 철회될 수 있다고 명시. 페이지가 이 큐비트를 논리 큐비트라고 적었는지는 확인하지 못함" },
];

/** 본문 대응: 7(gap) → 8(deadline) → 9(noprediction) → 10(sources) → review. 숫자는 ../reading-quantum-resource-estimates.tsx 머리 주석. */
export default function Outlook() {
  return (
    <>
      <section id="gap" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 추정서가 요구하는 것과 지금 공개된 장치 사이는 아직 몇 자릿수입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            필요량은 2025년 추정서 기준으로 논리 큐비트 1,537개, 논리 오류 주기당 10⁻¹⁵, Toffoli 65억 개입니다. 공개된 실험으로는 2024년 한 초전도 실험이 101큐비트 장치에서 거리 7 논리 큐비트 하나를 주기당 0.143% 오류로 유지했고, 2026년 한 이온 실험이 주기당 5×10⁻⁶을 보고했습니다.
          </p>
          <p className="leading-7">
            논리 오류는 앞의 것이 10⁻¹⁵의 1.4×10¹²배, 뒤의 것이 5×10⁹배 큽니다. 논리 큐비트 수는 1,537개 대 실험의 한 개(또는 한 자릿수 규모)입니다. 이 숫자들은 같은 장치의 것이 아니고 보관 실험이라 계산의 오류율이 아니므로 가까워지는 방향을 보는 용도로만 씁니다.
          </p>
          <p className="leading-7">
            한 공급자는 2029년 약 200큐비트·1억 게이트, 2033년 이후 약 2,000큐비트·10억 게이트를 목표로 내걸고 이 계획이 바뀔 수 있다고 적었습니다. 이 큐비트가 논리 큐비트이고 게이트를 Toffoli에 견준다면 2029년은 큐비트가 7.7배, 게이트가 65배 모자라고 2033년은 큐비트는 넘지만 게이트가 6.5배 모자랍니다. 공급자의 목표를 추정서와 한 줄에 놓는 계산이 가정 위에 있다는 점을 같이 밝혀야 합니다.
          </p>
        </div>
      </section>

      <section id="deadline" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 연도를 예측하는 대신 X + Y &gt; Z 부등식으로 전환 순서를 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            필요량 곡선은 내려오고 보유량 곡선은 올라갑니다. 둘이 만나는 해는 이 글도 알지 못하고, 위의 표와 갭은 방향만 보여 줍니다. 대신 쓸 수 있는 규칙이 있습니다. 자료가 비밀이어야 하는 기간 X와 전환에 드는 기간 Y의 합이 기계가 나올 때까지의 기간 Z보다 크면 이미 늦었다는 부등식입니다.
          </p>
        </div>
        <ShortExplainer spec={CURVES_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · X + Y > Z"
          question="비밀이 15년 필요한 키 교환과 수명이 10년인 서명 키 중 무엇을 먼저 옮겨야 하나요?"
          scope="모든 기간은 이 글이 세운 설명용 가정입니다. 기계가 나올 때까지의 기간 Z는 알 수 없는 값이라 12년과 20년 두 경우로 가정합니다."
          steps={[
            {
              label: "키 교환",
              expression: "X=15, Y=3 → 18",
              result: "Z=12이면 6년 늦음, Z=20이면 2년 여유",
              reason: "지금 녹음한 통신은 기계가 나온 뒤 풀리므로 X가 길수록 위험합니다.",
            },
            {
              label: "수명 긴 서명 키",
              expression: "X=0(소급 위조 불가), 키 수명 Y=10 → 10",
              result: "Z=12이면 여유, Z=8이면 늦음",
              reason: "서명은 위조가 기계가 나온 뒤에만 가능하므로 X가 사실상 없고 기기의 수명이 Y를 키웁니다.",
            },
          ]}
          conclusion="Z를 모르면 X와 Y가 큰 것부터 옮기고, 이것이 키 교환을 서명보다 먼저 옮기는 순서를 만듭니다."
          caveats={["이 숫자는 규칙을 보이기 위한 값이며 실제 X·Y·Z가 아닙니다.", "구체적 전환 일정과 암호별 영향은 위험 글 10절과 양자내성암호 글이 다룹니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 규칙의 장점은 Z를 맞히지 않아도 순서가 정해진다는 점입니다. 위험 글이 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#limits">10절</Link>에서 키 교환, 서명, 해시를 나눈 이유도 같은 부등식으로 읽힙니다.
          </p>
        </div>
      </section>

      <section id="noprediction" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 글이 연도를 말하지 않는 이유</h2>
        <div className={PROSE}>
          <p className="leading-7">
            세 이유가 있습니다. 필요량은 설계가 바뀔 때마다 몇 배씩 움직였고 그 변화가 하드웨어 소식과 무관하게 나왔습니다. 가장 최근의 숫자일수록 아직 실험으로 보인 적 없는 부품(qLDPC 위의 연산, 빠른 디코더, 재배)에 더 기댑니다. 그리고 이 글이 읽은 추정서 모두가 저자 보고값이고 독립된 검증이 확인되지 않았습니다.
          </p>
          <p className="leading-7">
            그래서 이 글에서 가져갈 것은 날짜가 아니라 질문입니다. 이 숫자는 어느 층에서 줄었나, 큐비트와 시간 중 무엇을 갚았나, 가정이 같은가, 디코더와 공장은 들어 있나, 실험으로 보인 부품만 쓰는가. 새 추정서가 나오면 이 다섯 질문과 변천 표의 한 줄 추가로 읽을 수 있습니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것(2026-12 기준)</h2>
        <div className={PROSE}>
          <p className="leading-7">아래는 2026-12-24에 직접 연 자료입니다. 수치는 모두 저자나 공급자의 보고값입니다.</p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것은 2012년 전후의 약 10억 큐비트 추정의 원문과 조건, 2024년 나머지 수 체계 방식의 정확한 논리 큐비트 수, 고양이 큐비트 위 부호로 2만 큐비트대를 주장한 원 논문, 2026-02 추정서의 뒷부분, 2025년 추정서의 공장 개수와 4.96일 계산의 설명입니다. 국가 기관의 전환 시한 문서는 이 글에서 열지 않았습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2025년 추정서에서 쉬는 입력을 일반 패치(1,352개)로 두면 합계는 얼마일까요? (답: 1,280×1,352 = 1,730,560이 되어 합계는 약 2,078,024로 약 2.3배, 3절)
          </p>
          <p className="leading-7">
            어떤 새 추정서가 큐비트를 반으로 줄이고 시간을 세 배로 늘렸다면 큐비트·시간은 어떻게 바뀔까요? (답: 1.5배로 오릅니다, 5절)
          </p>
          <p className="leading-7">
            X=10, Y=5, Z=20이면 늦었을까요? (답: 15 &lt; 20이라 5년 여유, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
