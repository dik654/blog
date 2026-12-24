import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MIGRATION_INEQUALITY_SHORT } from "./viz/migration.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(inequality) → 4(order). 숫자는 ../pqc-migration-timelines-and-inventory.tsx 머리 주석. */
export default function Budget() {
  return (
    <>
      <section id="inequality" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 기한은 외우는 것이 아니라 X + Y가 Z보다 긴지로 거꾸로 계산합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기관이 정한 해가 모든 시스템에 같은 무게를 갖지는 않습니다. 자기 데이터가 늦었는지를 가리는 데는 세 기간이면 충분합니다. 비밀로 지켜야 하는 기간 X, 전환을 마치는 데 걸리는 기간 Y, 암호를 푸는 양자컴퓨터가 오기까지의 기간 Z입니다.
          </p>
          <p className="leading-7">
            오늘 녹음된 통신은 전환이 끝난 뒤에도 X년 동안 비밀이어야 하므로, 전환을 끝내고 X년을 더 지켜야 하는 총기간은 X 더하기 Y입니다. 이 합이 Z보다 길면 기계가 오는 날 아직 비밀이어야 할 데이터가 이미 풀려 있습니다.
          </p>
          <p className="leading-7">
            Z는 누구도 모르기 때문에 이 계산은 Z를 맞히는 것이 아니라 줄일 수 있는 쪽을 찾는 도구입니다. X는 데이터의 성격이 정하고 줄이기 어렵습니다. Y는 준비가 정하므로 줄일 수 있고, 가장 큰 몫이 어디에 무엇이 있는지 찾는 기간입니다.
          </p>
        </div>
        <ShortExplainer spec={MIGRATION_INEQUALITY_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 전환이 늦었는지 가리기"
          question="비밀 기간 X가 10년, 전환 기간 Y가 6년이고 Z를 15년으로 가정하면 전환은 늦었나요? Y를 줄이면 어떻게 되나요?"
          scope="모두 설명용 가정입니다. Z는 예측이 아니라 가정이며 실제 값은 알려져 있지 않습니다. 기간의 단위는 연입니다."
          steps={[
            {
              label: "필요한 총기간",
              expression: "X + Y = 10 + 6",
              result: "16년",
              reason: "전환이 끝나는 6년 뒤부터도 10년을 더 비밀로 두어야 합니다.",
            },
            {
              label: "Z와 비교",
              expression: "16 − 15",
              result: "1년 늦음",
              reason: "합이 Z를 넘으면 기계가 오는 날에도 아직 비밀이어야 할 기록이 남아 있습니다.",
            },
            {
              label: "Y를 줄이면",
              expression: "10 + 4",
              result: "14년, 1년 여유",
              reason: "목록 조사를 자동화해 Y를 6년에서 4년으로 줄인 경우입니다.",
            },
            {
              label: "Z가 더 짧다면",
              expression: "Z = 12",
              result: "14 − 12 = 2년 늦음",
              reason: "Y를 줄이는 것만으로 모자라면 X를 줄입니다. 곧 오래 보관하는 데이터를 줄이거나 더 일찍 바꿉니다.",
            },
          ]}
          conclusion="합이 Z를 넘는지가 판정이고, 그 합에서 우리가 움직일 수 있는 것은 주로 Y입니다."
          caveats={["이 부등식은 소급 해독이 문제인 기밀 데이터에 맞는 모형입니다. 서명은 다음 절처럼 X의 뜻이 달라집니다.", "Z에 어떤 값을 넣어도 증명이 되지 않으며, 두 기간의 합을 줄일수록 안전하다는 방향만 확실합니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산은 기관의 기한을 읽는 법도 바꿉니다. 2030년이라는 해는 모든 시스템의 마감이 아니라 Y를 거꾸로 세어 지금 시작해야 하는 이유입니다. 위험 글이 다룬 자원 추정은 Z의 후보를 줄 뿐 날짜를 주지 않으므로 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#comparison">위험 글의 9절</Link>의 숫자를 Z로 가져오지 않습니다.
          </p>
        </div>
      </section>

      <section id="order" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 키 교환이 서명보다 먼저인 이유는 X의 뜻이 다르기 때문입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            키 교환에서 X는 통신 내용을 비밀로 지켜야 하는 기간이고, 지금 녹음된 것이 X년 뒤에 풀리면 안 되므로 오늘 바꿀수록 합이 작아집니다. 그래서 미국 지침이 키 설정을 서명보다 한 해 앞에 둡니다.
          </p>
          <p className="leading-7">
            서명에서 X는 서명이 위조되지 않아야 하는 기간입니다. 서명은 검증하는 순간에만 믿으면 되므로 녹음의 문제는 없지만, 기기에 박힌 검증 키는 그 기기가 쓰이는 동안 계속 믿어집니다. 곧 X는 기기의 수명에 가깝습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 펌웨어 검증 키의 X와 Y"
          question="지금 설계해 2년 뒤 출하하고 15년 쓰는 기기의 펌웨어 검증 키는 Z를 15년으로 가정하면 언제까지 양자내성이어야 하나요?"
          scope="모두 설명용 가정입니다. 설계에서 출하까지 2년, 기기 수명 15년. 출하 뒤에는 검증 키를 현장에서 바꾸지 못한다고 가정합니다."
          steps={[
            {
              label: "전환 기간 Y",
              expression: "설계에서 출하까지",
              result: "2년",
              reason: "검증 키를 정하는 시점이 지금이고 그 키가 기기에 들어가는 때가 출하입니다.",
            },
            {
              label: "믿어야 하는 기간 X",
              expression: "출하 후 기기 수명",
              result: "15년",
              reason: "그 기간 동안 같은 키가 서명을 받아들입니다.",
            },
            {
              label: "판정",
              expression: "2 + 15 vs 15",
              result: "17 > 15, 2년 늦음",
              reason: "이 기기의 검증 키는 기존 알고리즘이면 안 되고 출하 시점에 이미 양자내성이어야 합니다.",
            },
          ]}
          conclusion="갱신할 수 없는 서명 키에서는 소급 위험이 없어도 X가 길어 합이 Z를 넘고, 이런 키가 서명 전환에서 가장 먼저 움직일 대상입니다."
          caveats={["현장 갱신이 가능한 서명 키는 X가 짧아 같은 기준을 적용하지 않습니다.", "서명 알고리즘을 정하는 일은 표준과 장치 크기의 제약을 함께 봐야 해서 이 글은 선택을 권하지 않습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 순서는 둘로 읽습니다. 통신 기밀은 키 교환을 먼저, 기기에 박힌 서명 키는 갱신 가능한지를 먼저 봅니다. 그 구분을 할 수 있으려면 어떤 키가 어디에 있는지 알아야 하므로 목록 조사가 순서의 처음에 옵니다.
          </p>
        </div>
      </section>
    </>
  );
}
