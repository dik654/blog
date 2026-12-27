import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASELINE_SHORT, SUMMARY_SHORT } from "./viz/opening.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview, 느리다는 신고와 1분 요약) → B(baseline, 점검 항목과 지난 값). 숫자는 조립 파일 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. "어제까지는 괜찮았는데"에 답하려면 필요한 어제 값</h2>
        <ShortExplainer spec={SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            오후 세 시에 사무실 한 층이 느리다는 연락이 온다. 그 층 스위치에 들어가 보면 올라가는 선의 사용률 30%, 오류 4,620, 버린 패킷 18,342처럼 숫자는 잔뜩 있는데, 평소와 같은지는 알 길이 없다. 어제 값을 아무도 적어 두지 않았기 때문이다.
          </p>
          <p className="leading-7">
            장비를 지켜본다는 것은 이 빈칸을 미리 채워 두는 일이다. 숫자를 주기적으로 가져와 시각과 함께 쌓고, 평소와 달라지면 알아채고, 그중 급한 것만 사람에게 보낸다. 위 그림의 여섯 장면이 그 길 전체다.
          </p>
          <p className="leading-7">
            그 길을 숫자를 넣어 따라가 보자. 무엇을 점검할지 정하고, 쌓이기만 하는 카운터에서 속도를 구하고, 장비에 묻는 방법과 장비가 먼저 알리는 방법을 가른 뒤에 선을 어디에 그을지 따진다. 끝에는 사용률이 낮은데도 패킷이 버려지는 까닭이 남는다.
          </p>
          <p className="leading-7">
            경보를 누가 받고 어떻게 넘기는지, 감시 자체가 죽었을 때 어떻게 아는지는{" "}
            <Link to="/cs/cloud/observability-oncall#why-two">관측과 온콜</Link>이 다룬다. 서버 안의 CPU·메모리·디스크를 보는 도구는{" "}
            <Link to="/cs/cloud/linux-observability-proc-psi-perf-ebpf#use-grid">서버를 관측하는 도구</Link>에 있고, 여기서는 망 장비 쪽 숫자만 본다.
          </p>
          <p className="leading-7">
            그림의 순서만 기억해도 큰 틀은 잡힌다. 첫 칸은 무엇을 적어 둘지 정하는 일이다.
          </p>
        </div>
        <ContentBoundary article="network-device-monitoring-snmp-syslog" />
      </section>

      <section id="baseline" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 적어 둔 숫자는 지난 값과 견줘야 읽힌다</h2>
        <ShortExplainer spec={BASELINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정기 점검에서 적는 항목은 장비 종류가 달라도 거의 같다. 장비 자체의 건강으로는 CPU 사용률, 메모리 여유, 내부 온도를 보고 전원 장치 두 개가 모두 살아 있는지와 팬이 도는지를 확인한다.
          </p>
          <p className="leading-7">
            선마다는 링크가 올라와 있는지와 최근에 오르내린 횟수, 들어오고 나간 양, 오류와 버린 패킷 수를 본다. 여기에 최근 로그 가운데 심각한 줄과 지금 설정을 파일로 받아 둔 백업이 더해진다.
          </p>
          <p className="leading-7">
            이 항목들을 이전 점검과 비교하는 까닭은 대부분의 숫자가 그 자체로는 뜻이 없어서다. 오류 카운터는 장비가 켜진 뒤로 계속 더해진 값이라, 4,620이 2년 치인지 지난 일주일 치인지에 따라 전혀 다른 이야기가 된다.
          </p>
          <p className="leading-7">
            온도 58℃도 마찬가지다. 그 장비가 늘 55℃였다면 평범하지만, 늘 41℃였다면 팬이나 공기 흐름을 볼 이유가 된다.
          </p>
          <p className="leading-7">
            전원과 팬은 비교가 더 중요하다. 전원 장치가 둘인 장비는 하나가 죽어도 멀쩡히 돌아가서, 적어 두는 사람이 없으면 나머지 하나가 죽는 날에야 알게 된다. 이중으로 둔 것일수록 "둘 다 살아 있음"을 점검 항목으로 적어야 한다.
          </p>
          <p className="leading-7">
            설정 백업을 점검에 넣는 까닭도 같다. 숫자가 달라진 날을 찾았을 때 그날 설정이 바뀌었는지 알 수 있어야 원인이 이어진다.
          </p>
          <p className="leading-7">
            장비에는 지금 동작 중인 설정과 다시 켤 때 읽는 저장된 설정이 따로 있어서, 둘이 다르면 재부팅 한 번에 동작이 바뀐다. 백업을 받을 때 이 차이도 함께 본다.
          </p>
          <p className="leading-7">
            사람이 일주일에 한 번 적기만 해도 이만큼은 알 수 있다. 그래도 "오후 세 시에 느렸다"에 답하기에는 일주일 간격이 너무 넓다. 같은 일을 5분마다 기계에게 맡기려면 계산이 하나 필요하다.
          </p>
        </div>
      </section>
    </>
  );
}
