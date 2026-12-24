import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONTINUED_FRACTION_SHORT } from "./viz/continued-fraction.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: B(continued-fraction) → 5(retry). 숫자는 ../shor-algorithm-circuit-and-cost.tsx 머리 주석. */
export default function Recovery() {
  return (
    <>
      <section id="continued-fraction" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 연분수가 85/512에서 주기 6을 꺼냅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            측정값 85를 512로 나눈 85/512는 약 0.166입니다. 우리가 알고 싶은 것은 s/6 꼴 분수(여기서는 1/6)이고, 그 분모 6이 곧 주기이므로 이 근사치에서 분모가 작은 분수를 거꾸로 찾는 문제가 됩니다.
          </p>
        </div>
        <ShortExplainer spec={CONTINUED_FRACTION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            연분수는 유클리드 호제법과 같은 나눗셈을 되풀이해 얻습니다. 몫이 차례로 6, 42, 2이고, 앞에서부터 잘라 만든 분수(1/6, 42/253, 85/512)가 갈수록 정확해지는 근사입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 85/512의 연분수"
          question="측정값 85에서 주기 후보와 인수는 어떻게 나오나요?"
          scope="N=21, 밑 2, 레지스터 512칸. 나눗셈은 유클리드 호제법과 같고 이 부분은 일반 컴퓨터가 합니다."
          steps={[
            {
              label: "나눗셈 되풀이",
              expression: "512 = 6×85 + 2, 85 = 42×2 + 1, 2 = 2×1",
              result: "몫 6, 42, 2",
              reason: "분수 85/512의 분모를 분자로 나누는 것을 나머지가 0이 될 때까지 되풀이합니다.",
            },
            {
              label: "근사 분수",
              expression: "1/6, 42/(6×42+1) = 42/253, 85/512",
              result: "분모 6, 253, 512",
              reason: "몫을 하나씩 더해 갈수록 85/512에 가까워지되 분모가 커집니다.",
            },
            {
              label: "분모 제한",
              expression: "주기 r ≤ N = 21",
              result: "1/6에서 멈춤",
              reason: "다음 근사의 분모 253은 21을 넘어 주기일 수 없으므로 앞의 1/6이 후보입니다.",
            },
            {
              label: "검산",
              expression: "2⁶ = 64 = 3×21 + 1",
              result: "나머지 1, 주기 6 확정",
              reason: "후보를 실제 거듭제곱으로 확인합니다. 틀렸으면 후보를 버립니다.",
            },
            {
              label: "최대공약수",
              expression: "2³ = 8, gcd(8−1, 21), gcd(8+1, 21)",
              result: "7과 3",
              reason: "주기가 짝수이고 8이 −1(= 20)이 아니므로 21 = 3 × 7이 나옵니다.",
            },
          ]}
          conclusion="85에서 주기 6을 얻고 7과 3으로 21을 나눕니다. 양자 회로의 몫은 85를 측정값으로 만드는 데까지이고 나머지는 몇 번의 나눗셈입니다."
          caveats={["이 예는 85가 가장 가까운 정수 칸이라 한 번에 복원됩니다. 번짐이 더 큰 칸이 나오면 후보가 틀려 재시도할 수 있습니다.", "연분수 복원의 오차 조건은 아래 본문의 부등식으로 확인합니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            레지스터를 N² 이상으로 잡는 이유가 여기에 있습니다. 측정값이 가장 가까운 칸이면 오차가 1/(2 × 512) = 1/1024이고, 이것이 서로 다른 두 분수(분모 21 이하)의 최소 간격에서 나온 한계 1/(2 × 441) = 1/882보다 작으면 그 근처의 분수는 하나뿐입니다.
          </p>
          <p className="leading-7">
            512는 이 조건을 만족하고 256(오차 1/512)은 만족하지 못합니다. 그래서 칸 수를 N² 이상으로 잡습니다. 최근 추정서는 지수를 짧게 쓰는 변형으로 이 레지스터 크기를 줄이는데, 복원 후처리가 달라지는 만큼 이 글의 단순한 형태는 입문용 기준선입니다.
          </p>
        </div>
      </section>

      <section id="retry" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 봉우리마다 결과가 다르고 밑에 따라 실패도 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            측정은 6개 봉우리 중 하나를 같은 확률로 고릅니다. 봉우리마다 얻는 분수의 기약분수 꼴이 달라서 모두 주기 6을 바로 주지는 않습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">s</th>
                <th className="py-2 pr-3">측정값 근처</th>
                <th className="py-2 pr-3">기약분수</th>
                <th className="py-2 pr-3">후보 분모</th>
                <th className="py-2">결과</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">0</td><td className="py-2 pr-3">0</td><td className="py-2 pr-3">0/1</td><td className="py-2 pr-3">1</td><td className="py-2">정보 없음, 재시도</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">1</td><td className="py-2 pr-3">85</td><td className="py-2 pr-3">1/6</td><td className="py-2 pr-3">6</td><td className="py-2">2⁶ mod 21 = 1, 성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">171</td><td className="py-2 pr-3">1/3</td><td className="py-2 pr-3">3</td><td className="py-2">2³ = 8이라 실패, 2배인 6은 성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">256</td><td className="py-2 pr-3">1/2</td><td className="py-2 pr-3">2</td><td className="py-2">2² = 4라 실패, 3배인 6은 성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4</td><td className="py-2 pr-3">341</td><td className="py-2 pr-3">2/3</td><td className="py-2 pr-3">3</td><td className="py-2">s=2와 같음, 2배인 6은 성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">5</td><td className="py-2 pr-3">427</td><td className="py-2 pr-3">5/6</td><td className="py-2 pr-3">6</td><td className="py-2">성공</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            s와 6이 약수를 공유하면(s=2, 3, 4) 분수가 약분되어 분모가 주기의 약수만 나옵니다. 후보의 2배, 3배를 차례로 검산하면 살릴 수 있고, s=0이면 후보 1이라 정보가 없어 다시 돌려야 합니다. 이 표의 확률은 봉우리 여섯이 같다는 근사입니다.
          </p>
          <p className="leading-7">
            약분이 심하면 같은 밑으로 여러 번 돌려 얻은 분모들의 최소공배수를 쓰는 방법도 있습니다. 위험 글의 128/256 실패 예가 이 약분 경우의 가장 작은 판입니다.
          </p>
          <p className="leading-7">
            주기를 얻은 뒤에도 실패가 남습니다. 주기가 홀수이거나 a^(r/2)가 −1과 같은 수이면 마지막 최대공약수가 1 또는 21이라 쓸모가 없습니다. N=21의 서로소인 밑 2~20 열한 개를 직접 따져 보면 아래와 같습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">밑 a</th>
                <th className="py-2 pr-3">주기 r</th>
                <th className="py-2">결과</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">2, 10, 11, 19</td><td className="py-2 pr-3">6</td><td className="py-2">성공(a³이 ±1이 아님)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">8, 13</td><td className="py-2 pr-3">2</td><td className="py-2">성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4, 16</td><td className="py-2 pr-3">3</td><td className="py-2">실패: 홀수 주기</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">5, 17</td><td className="py-2 pr-3">6</td><td className="py-2">실패: 5³ = 125 = 20 = −1 (mod 21)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">20</td><td className="py-2 pr-3">2</td><td className="py-2">실패: 20 = −1</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            열한 개 중 여섯이 성공이므로 밑을 무작위로 골라도 평균 두 번 안에 성공합니다. 밑이 21과 약수를 공유하면(3, 6, 7, 9, …) 양자 회로 없이 최대공약수 한 번으로 이미 인수가 나오므로 처음에 검사해 걸러 둡니다.
          </p>
          <p className="leading-7">
            큰 N에서도 실패는 같은 종류이고 확률의 하한이 알려져 있지만, 이 글에서는 N=21의 계산으로만 확인했습니다. 이제 이 회로 전체를 RSA-2048 크기로 키우면 어디서 비용이 드는지를 셉니다.
          </p>
        </div>
      </section>
    </>
  );
}
