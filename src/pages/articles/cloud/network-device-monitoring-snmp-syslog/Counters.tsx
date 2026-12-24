import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RATE_SHORT, WRAP_SHORT } from "./viz/counters.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 0(counter-rate, 20억 → 132.5억 → 300 Mbps → 30%) → 1(counter-wrap, 34초·5.7분·46년). */
export default function Counters() {
  return (
    <>
      <section id="counter-rate" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 쌓이기만 하는 카운터 두 번으로 속도 하나를 만듭니다</h2>
        <ShortExplainer spec={RATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            장비는 "지금 초당 얼마"를 직접 알려 주지 않습니다. 선마다 받은 바이트 수, 보낸 바이트 수, 오류 수를 켜진 뒤로 계속 더해 갈 뿐입니다. 속도는 묻는 쪽이 만듭니다. 같은 카운터를 두 번 읽어 뒤 값에서 앞 값을 빼고, 그 사이 시간으로 나눕니다.
          </p>
          <p className="leading-7">
            이 글 전체가 쓰는 사례는 1 Gbps 포트 하나와 5분 주기입니다. 10:00에 읽은 받은 바이트 수가 20억, 10:05에 읽은 값이 132.5억입니다(가정). 아래 장부가 이 두 값에서 사용률 30%가 나오는 과정입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 두 표본에서 사용률까지"
          question="5분 간격으로 읽은 누적 바이트 두 값에서 그 5분의 평균 속도와 사용률은 얼마일까요?"
          scope="한 방향(받는 쪽)만 셉니다. 두 번 읽은 사이에 카운터가 한 바퀴 돌지 않았고 장비가 재부팅되지 않았다고 봅니다."
          steps={[
            { label: "차이", expression: "132.5억 − 20억", result: "112.5억 바이트", reason: "누적값에서 앞 값을 빼야 그 5분 동안 받은 양만 남습니다." },
            { label: "비트로", expression: "112.5억 × 8", result: "900억 비트", reason: "카운터는 바이트로 세고 선의 속도는 초당 비트로 말합니다." },
            { label: "시간으로", expression: "900억 ÷ 300초", result: "초당 3억 비트 = 300 Mbps", reason: "5분은 300초입니다. 실제로 읽은 시각의 차이를 써야 주기가 밀렸을 때 틀리지 않습니다." },
            { label: "사용률", expression: "300 Mbps ÷ 1,000 Mbps", result: "30%", reason: "포트 속도 1 Gbps에 대한 비율입니다." },
          ]}
          conclusion="그래프의 점 하나는 '그 5분 동안의 평균 300 Mbps'입니다. 그 5분 안에서 어떻게 오르내렸는지는 이 숫자에 없습니다."
          caveats={[
            "20억과 132.5억은 계산을 보이기 위한 가정입니다.",
            "나누는 시간은 정해 둔 주기가 아니라 두 표본을 실제로 읽은 시각의 차이여야 합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            오류와 버린 패킷도 똑같이 다룹니다. 누적값 4,620을 보고 놀랄 것이 아니라, 직전 값과의 차이를 시간으로 나눈 "5분에 몇 개"를 봅니다. 누적값이 큰 것은 장비가 오래 켜져 있었다는 뜻일 수 있지만, 차이가 0이 아니라는 것은 지금도 일어나고 있다는 뜻입니다.
          </p>
          <p className="leading-7">
            주기를 정할 때는 양쪽 비용을 함께 봅니다. 주기가 길면 짧게 치솟은 순간이 평균에 묻히고, 짧으면 장비가 답하느라 CPU를 쓰고 저장할 점도 늘어납니다. 5분으로 시작하고 중요한 선만 1분으로 줄이는 식이 흔합니다.
          </p>
          <p className="leading-7">
            뒤 값이 앞 값보다 작게 나오는 경우가 있습니다. 장비가 재부팅해 0부터 다시 셌거나, 카운터가 끝까지 차서 한 바퀴 돈 것입니다. 앞의 경우 그 점은 버리면 되지만 뒤의 경우는 그렇게 간단하지 않습니다. 다음 절이 그 이야기입니다.
          </p>
        </div>
      </section>

      <section id="counter-wrap" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 32비트 카운터는 1G 선에서 34초마다 한 바퀴 돕니다</h2>
        <ShortExplainer spec={WRAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            카운터는 정해진 크기의 칸에 셉니다. 32비트 칸은 2의 32제곱, 약 42.9억까지 세고 그다음에 0으로 돌아갑니다. 한 바퀴만 돌았다면 고칠 수 있습니다. 뒤 값이 앞 값보다 작으면 42.9억을 한 번 더해서 빼면 됩니다. 문제는 두 번 읽는 사이에 몇 바퀴를 돌았는지 알 방법이 없다는 점입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 바퀴에 걸리는 시간"
          question="받은 바이트를 세는 32비트 카운터는 선이 가득 찼을 때 몇 초에 한 바퀴를 돌까요?"
          scope="선이 계속 가득 차 있다고 보는 가장 빠른 경우입니다. 실제 사용률이 낮으면 그만큼 오래 걸립니다."
          steps={[
            { label: "칸의 크기", expression: "2^32", result: "4,294,967,296바이트 ≈ 42.9억", reason: "32비트로 셀 수 있는 값의 개수입니다." },
            { label: "비트로", expression: "42.9억 × 8", result: "약 343.6억 비트", reason: "선의 속도와 견주려고 비트로 바꿉니다." },
            { label: "1 Gbps", expression: "343.6억 ÷ 10억", result: "약 34초", reason: "5분(300초) 주기 한 번에 여덟 바퀴를 넘게 돕니다." },
            { label: "100 Mbps", expression: "343.6억 ÷ 1억", result: "약 344초 = 5.7분", reason: "5분 주기로는 한 바퀴를 넘지 않아 바로잡을 수 있습니다." },
            { label: "64비트, 100 Gbps", expression: "2^64 × 8 ÷ 1,000억", result: "약 14.8억 초 ≈ 46년", reason: "64비트 칸은 가장 빠른 선에서도 한 바퀴 돌 일이 사실상 없습니다." },
          ]}
          conclusion="1 Gbps 이상인 포트는 주기를 줄이는 것으로는 부족합니다. 같은 값을 64비트 칸에 세는 항목을 읽어야 합니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            증상은 "그래프가 실제보다 낮고 톱니 모양"으로 나타납니다. 선이 바쁠수록 더 많이 돌아 더 낮게 나오므로, 가장 바쁜 시간에 사용률이 뚝 떨어져 보이는 거꾸로 된 그래프가 됩니다. 바쁜 선에서 이런 모양을 보면 감시 서버가 어느 항목을 읽고 있는지부터 확인합니다.
          </p>
          <p className="leading-7">
            이 문제는 표준이 이미 정리해 두었습니다. 인터페이스 값의 목록을 정한 문서는 선이 빠를수록 넓은 칸을 쓰라고 요구합니다.
          </p>
        </div>
        <CitationBlock
          source="RFC 2863 · The Interfaces Group MIB, 3.1.6절 Counter Size (2026-12-24 확인)"
          citeKey={1}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc2863"
        >
          32비트 바이트 카운터가 한 바퀴 도는 최소 시간을 10 Mb/s에서 57분 남짓, 100 Mb/s에서 5.7분, 1 Gb/s에서 34초로 적고, 한 바퀴를 놓치지 않을 만큼 자주 묻는 것이 점점 어려워진다고 설명합니다. 그래서 650 Mb/s 이상으로 동작하는 인터페이스는 64비트 패킷·바이트 카운터를 반드시 지원하도록 정합니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            받은 바이트를 예로 들면 32비트 항목의 이름은 ifInOctets, 64비트 항목은 ifHCInOctets입니다. HC는 high capacity의 약자입니다. 64비트 항목을 읽으려면 6절에서 볼 버전 2c 이상이어야 합니다. 가장 오래된 버전 1에는 64비트 값을 담는 형식이 없습니다.
          </p>
          <p className="leading-7">
            여기까지가 숫자를 만드는 산수입니다. 이제 그 카운터를 장비에서 어떻게 가져오는지로 넘어갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
