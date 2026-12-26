import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEASUREMENT_HEAD_SHORT } from "./viz/sections.shorts";

const rules = [
  ["kernel latency (µs)", "한 op의 시간이다. shape·dtype·launch 방식이 같을 때만 비교한다."],
  ["bandwidth (TB/s)", "한 memory path의 전송률이다. 어떤 byte를 어떤 구간에서 세었는지 적는다."],
  ["처리량 (tok/s)", "serving loop 전체다. prompt·output 길이, concurrency, 품질 설정을 함께 적는다."],
  ["acceptance length", "MTP의 cycle당 확정 token 수다. 분포와 quality 설정 없이 평균만 옮기지 않는다."],
] as const;

export default function Measurement() {
  return (
    <section id="measurement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        µs·TB/s·tok/s를 한 숫자로 섞지 않고 읽는 법
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <ShortExplainer spec={MEASUREMENT_HEAD_SHORT} />
        </div>
        <p className="leading-7">
          앞 절의 roofline 하한은 계산으로 얻은 기대치일 뿐이고 실제 시스템의 숫자는 재 봐야 안다. 둘은 단위도 관측 범위도 다르기 때문에, 다른 글이나 발표의 수치를 읽을 때도 어느 층의 숫자인지부터 가려야 한다.
        </p>
        <div className="not-prose my-6 overflow-hidden rounded-lg border border-border/70">
          <div className="divide-y divide-border/70">
            {rules.map(([metric, rule]) => (
              <article
                key={metric}
                className="grid min-w-0 gap-1 px-4 py-4 md:grid-cols-[1fr_2.5fr] md:gap-4"
              >
                <p className="break-words text-sm font-semibold">{metric}</p>
                <p className="break-words text-sm text-muted-foreground">{rule}</p>
              </article>
            ))}
          </div>
        </div>
        <p className="leading-7">
          수치를 옮길 때는 hardware, 병렬화(TP 크기), batch, precision,
          software commit, clock·power 설정, 입력과 출력 길이를 같이 적는다.
          이 조건이 하나라도 빠지면 그 숫자는 비교 대상이 아니라 참고 일화다.
        </p>
        <p className="leading-7">
          수치에는 출처도 붙여 누가 어떤 방법으로 잰 값인지 구분한다. 직접 재현한 값, 공식 문서에서 계산한 값, 남이 보고한 값을 한 표에 섞으면 근거의 강도가 사라지기 때문이다. 이 글의 6.65GB/rank 같은 숫자는 계산 방식을
          보이려는 설명용 가정이며 측정값이 아니다.
        </p>
        <p className="leading-7">
          재는 순서는 다른 kernel에도 그대로 쓸 수 있다. 먼저 traffic roofline으로 기대치를 세우고,
          profile로 underutilization을 찾고, kernel·runtime을 고친 뒤 MTP
          acceptance를 품질과 함께 확인한다. 각 단계마다 전체 trace를 다시 재서
          병목이 어디로 옮겨 갔는지 본다.
        </p>
      </div>
    </section>
  );
}
