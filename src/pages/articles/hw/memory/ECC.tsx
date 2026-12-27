import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import EccPathViz from "./viz/EccPathViz";
import HammingBoundViz from "./viz/HammingBoundViz";

const operations = [
  [
    "수집",
    "고친 오류와 고치지 못한 오류를 모듈과 랭크, 행 번호 및 발생 시각에 연결한다.",
  ],
  ["판정", "증가율과 반복 위치를 온도 변화와 전원 기록에 비춰 본다."],
  [
    "격리",
    "오류 등급에 따라 페이지 사용 중단, 다른 서버로 작업 이동, 예비 장비 전환과 하드웨어 오류 보고에 대응한다.",
  ],
  ["복구", "모듈을 바꾼 뒤 부하 시험을 하고 오류가 다시 늘어나는지 확인한다."],
] as const;

export default function ECC() {
  return (
    <section id="ecc" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        ECC는 메모리의 어느 구간에서 어떤 오류를 고칠까?
      </h2>
      <EccPathViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="ecc-protection-boundary" className="scroll-mt-24">
          <p>
            DDR5 칩 내부의 오류 정정 기능(on-die ECC)은 DRAM 안의 메모리 셀에서 읽은 값을 바로잡아 수율과 신뢰성을 높인다. 이 기능이 보호하는 범위는 칩 안이다. 칩 밖의 데이터 핀(DQ)과 모듈 배선, 메모리 버스에서 생긴 오류까지 보호하지는 않는다.</p>
        <p>시스템 단위의 ECC는 검사 비트를 추가로 저장하는 모듈과 메모리 제어기를 함께 쓴다. 데이터와 검사 비트를 묶은 부호어를 만들고 다시 읽을 때 검사 결과인 신드롬을 계산해 더 넓은 전송 구간을 보호한다. DDR5라는 표시만으로 이 기능의 지원 여부를 알 수는 없다.
          </p>
        </div>
        <div id="ecc-syndrome-secded" className="scroll-mt-24">
          <HammingBoundViz />
          <ExplainedFormula
            question="데이터 m비트에서 한 비트의 오류 위치를 찾으려면 해밍 검사 비트가 최소 몇 개 필요할까?"
            idea={
              <p>
                검사 비트가 r개면 신드롬으로 2ʳ가지 상태를 나타낼 수 있다. 데이터와 검사 비트의 각 위치에서 한 비트가 틀린 경우와 오류가 없는 경우를 모두 구별할 수 있어야 한다.
              </p>
            }
            formula={"2^r\\ge m+r+1"}
            annotatedFormula={String.raw`\underbrace{2^r}_{\text{신드롬 수}}\ge \underbrace{m+r}_{\text{오류 위치 수}}+\underbrace{1}_{\text{오류 없음}}`}
            operations={[
  { expression: String.raw`2^r`, annotation: ["검사 비트 r개로 구분할 수 있는", "신드롬의 가짓수다", "r=7이면 128가지다"] },
  { expression: String.raw`m+r+1`, annotation: ["데이터와 검사 비트의 단일 오류 위치에", "오류가 없는 경우 하나를 더한다", "m=64, r=7이면 72 → 128≥72"] },
]}
            terms={[
              {
                symbol: "m",
                name: "데이터 비트 수",
                description:
                  "한 부호어에서 보호하려는 데이터의 비트 수다.",
              },
              {
                symbol: "r",
                name: "해밍 검사 비트 수",
                description:
                  "한 비트의 오류 위치를 가리키는 신드롬을 만드는 데 쓰는 검사 비트 수다.",
              },
              {
                symbol: "+1",
                name: "오류 없음",
                description:
                  "어느 비트도 바뀌지 않은 정상 상태 한 가지를 뜻한다.",
              },
            ]}
            assumptions={[
              "비트가 독립적으로 뒤집힌다고 가정한다. 해밍 부호로 한 비트의 오류를 고치는 데 필요한 최소 조건이다.",
              "단일 오류 정정과 이중 오류 검출(SECDED)에는 보통 전체 패리티 비트를 더한다. 부호어와 기호 단위, 칩 단위 오류를 다루는 기능(Chipkill)은 장비마다 다르다.",
              "이 식으로 연속된 비트 오류, 칩 전체의 고장이나 드러나지 않는 데이터 손상을 모두 막을 수 있는 것은 아니다.",
            ]}
            interpretation="m=64일 때 r=7이면 128≥72이므로 단일 오류 위치를 나타낼 수 있다. 전체 패리티를 더한 SECDED 계열의 목표는 한 비트 오류를 고치고 두 비트 오류를 검출하는 것이다. 실제 장비의 신뢰성, 가용성과 정비 기능(RAS)은 제어기 문서에서 확인한다."
          />
        </div>
        <p>
          오류를 고쳤다는 기록은 해당 데이터를 복구했다는 뜻이다. 같은 모듈과 랭크에서 오류가 늘면 열과 전원 문제, 소켓 접촉 불량이나 부품 열화를 의심할 수 있다. 기록을 지우지 말고 시간당 발생 건수와 물리적 위치를 남긴다.</p>
        <p>고치지 못한 오류가 생기면 프로세스가 종료되거나 CPU가 하드웨어 오류를 보고할 수 있다. 서비스를 다른 장비로 넘기고 해당 서버를 격리하는 절차를 실제로 시험해야 한다.
        </p>
        <div className="not-prose my-6 grid min-w-0 gap-3 sm:grid-cols-2">
          {operations.map(([title, detail]) => (
            <article
              key={title}
              className="min-w-0 rounded-lg border border-border/70 p-4"
            >
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                {detail}
              </p>
            </article>
          ))}
        </div>
        <div id="paper-ddr5-on-die-ecc" className="scroll-mt-24">
          <CitationBlock
            source="Micron — DDR5 New Features"
            citeKey={3}
            type="paper"
            href="https://www.micron.com/content/dam/micron/global/public/products/white-paper/ddr5-new-features-white-paper.pdf"
          >
            Micron은 DRAM에서 데이터를 읽어 내보내기 전에 칩 내부 ECC가 동작하는 범위와 시스템 ECC의 차이를 설명한다. 개별 서버의 SECDED와 칩 단위 정정, 오류 기록 기능은 CPU와 보드의 RAS 문서를 우선한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
