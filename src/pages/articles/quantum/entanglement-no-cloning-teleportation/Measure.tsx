import ShortExplainer from "@/components/viz/ShortExplainer";
import { MATCH, NOSIGNAL } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(measure) → 4(nosignal). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Measure() {
  return (
    <>
      <section id="measure" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 두 큐비트에 모두 H를 걸어도 이 벨 쌍의 두 값은 같다</h2>
        <ShortExplainer spec={MATCH} />

        <div className={PROSE}>
          <p className="leading-7">
            벨 상태 (00 + 11)÷√2에서 첫 큐비트를 재면 0과 1이 반반으로 나온다. 0을 읽었다면 00만 남고 그 진폭이 1이 된다. 따라서 둘째를 같은 방향으로 재면 반드시 0이 나온다. 첫째가 1이면 11만 남으므로 둘째도 반드시 1이다.
          </p>
          <p className="leading-7">
            이 결과만 보면 두 값이 처음부터 같았다고 생각할 수 있다. 동전 두 개를 같은 면이 위로 오게 놓고 봉투에 하나씩 넣어도 한 봉투를 열면 다른 동전의 면을 알 수 있다. 두 값에 상관이 있다는 관찰만으로는 얽힘을 판정할 수 없다.
          </p>
          <p className="leading-7">
            새 벨 쌍을 준비하고 두 큐비트에 각각 H를 걸어 측정 방향을 바꿔 보자. (00 + 11)÷√2에 H를 두 쪽 모두 걸면 다시 (00 + 11)÷√2가 된다. 이 방향에서도 두 결과는 항상 같다.
          </p>
          <p className="leading-7">
            비교할 봉투 모형의 규칙을 정하자. 봉투에는 &ldquo;둘 다 0 또는 둘 다 1&rdquo;이라는 정보만 있다. 다른 방향으로 잴 때는 각자 독립적으로 0이나 1을 반반의 확률로 고른다고 가정한다. 이때 두 값이 같을 확률은 50%다.
          </p>
        </div>
        <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
          <table className="w-full table-fixed border-collapse text-sm leading-6 sm:table-auto sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-1.5 sm:pr-3">양쪽의 측정 방향</th>
                <th className="py-2 pr-1.5 sm:pr-3">이 벨 쌍의 일치 확률</th>
                <th className="py-2">봉투 모형의 일치 확률</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">0과 1 방향</td><td className="py-2 pr-1.5 sm:pr-3">100%</td><td className="py-2">100%</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">H를 건 뒤 재기</td><td className="py-2 pr-1.5 sm:pr-3">100%</td><td className="py-2">50%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            두 번째 줄을 보면 이 단순한 봉투 모형은 실험 결과를 설명하지 못한다. 더 많은 값을 미리 정해 두는 국소 모형까지 검토하려면 여러 방향을 섞어 측정하고 상관을 한 수로 요약하는 CHSH 검사가 필요하다. 그 계산은 얽힘을 이용한 키 분배를 다룰 때 살펴본다.
          </p>
        </div>
      </section>

      <section id="nosignal" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 밥의 기록만으로는 앨리스가 어떻게 쟀는지 알 수 없다</h2>
        <ShortExplainer spec={NOSIGNAL} />

        <div className={PROSE}>
          <p className="leading-7">
            앨리스와 밥이 벨 쌍 하나를 나눠 큐비트를 하나씩 갖는다. 앨리스가 측정 방향을 바꾸면 멀리 있는 밥에게 바로 소식을 보낼 수 있을까? 밥은 매번 0과 1 방향으로 자기 큐비트만 잰다고 가정하자.
          </p>
          <p className="leading-7">
            앨리스가 같은 방향으로 재면 두 값이 일치하므로 밥이 0을 볼 확률은 ½이다. 앨리스가 H를 걸고 재면 밥의 큐비트는 두 상태 중 하나가 된다. 두 상태가 나올 확률은 반반이고, 어느 쪽도 밥이 0을 볼 확률은 ½이다. 앨리스가 재지 않아도 00의 진폭을 제곱하면 역시 ½이다.
          </p>
          <p className="leading-7">
            세 경우 모두 밥에게는 0과 1이 50대 50으로 나온다. 같은 벨 쌍을 새로 준비해 1,000번 독립적으로 재면 밥이 0을 볼 횟수의 기댓값은 500번이다. 표준편차는 √(1,000×½×½)로 약 16번이다. 횟수가 이 정도 오르내려도 앨리스가 무엇을 했는지는 알 수 없다.
          </p>
          <p className="leading-7">
            상관을 보려면 두 사람의 기록을 맞춰 봐야 한다. 같은 방향으로 잰 앨리스의 결과 1,000개를 고전 통신으로 받아 순서대로 비교해야 밥도 두 값이 매번 같았음을 안다. 얽힘을 이렇게 활용하려면 고전 통신이 필요하므로 빛보다 빨리 소식을 전할 수 없다. <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link>도 마찬가지다.
          </p>
        </div>
      </section>
    </>
  );
}
