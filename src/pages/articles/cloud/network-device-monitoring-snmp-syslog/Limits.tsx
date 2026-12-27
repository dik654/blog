import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMIT_SHORT, TRACE_SHORT } from "./viz/practice.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(failure-trace, 1절의 신고를 끝까지) → 7(limits) → review(prediction-questions). 숫자는 공유 숫자 그대로. */
export default function Limits() {
  return (
    <>
      <section id="failure-trace" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 흔한 고장과 좁히는 순서</h2>
        <ShortExplainer spec={TRACE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            1절의 신고로 돌아가 끝까지 따라가 보자. 오후 세 시, 한 층이 느리다는 연락이 왔고 이번에는 기록이 있다.
          </p>
          <p className="leading-7">
            <strong>증상.</strong> 그 층 스위치에서 위로 올라가는 1G 선의 사용률은 30%이고, 지난 몇 주의 20~35% 범위 안이다. 장비 CPU, 메모리, 온도, 전원, 팬도 평소와 같다. 사용률 그래프만 보면 "망은 정상"이라고 답하게 된다.
          </p>
          <p className="leading-7">
            <strong>격리.</strong> 같은 선의 다른 카운터를 지난 값과 견준다. 나가는 쪽에서 버린 패킷이 어제까지 5분에 0개였는데 오후 두 시 반부터 5분마다 수천 개씩 는다. 들어오는 쪽 CRC 오류는 그대로 0이다.
          </p>
          <p className="leading-7">
            물리 문제는 아니고, 9절의 몰림이다. 주기를 1분으로 줄여 보니 매 정각 직후 1분의 사용률만 80%를 넘는다.
          </p>
          <p className="leading-7">
            <strong>원인.</strong> syslog를 그 시각으로 좁히면 오후 두 시 반에 설정 변경 줄이 있고, 설정 백업을 지난 것과 비교하니 그 층의 서버 세 대가 백업을 보내는 시각이 모두 매 정각으로 바뀌어 있다. 세 대가 동시에 한 선으로 보내면서 버퍼가 넘친 것이다.
          </p>
          <p className="leading-7">
            <strong>복구와 재발 방지.</strong> 세 서버의 시작 시각을 20분씩 흩자 버린 패킷의 증가가 0으로 돌아온다. 그 뒤 이 선에 "버린 패킷이 5분에 100개 넘게 10분 이어지면" 울리는 경보를 건다(숫자는 이 선의 평소 0을 기준으로 정한 가정). 사용률 선으로는 다음에도 잡히지 않아서다.
          </p>
          <p className="leading-7">
            이 추적이 가능했던 것은 지난 값, 64비트 카운터로 계산한 믿을 수 있는 속도, 시각이 맞는 로그, 설정 백업이 미리 있었기 때문이다. 감시 쪽이 고장 나는 경우도 흔하니 증상별로 볼 곳을 정리해 둔다.
          </p>
        </div>
        <ProgressiveDetail
          title="그래프가 끊기거나 이상한 모양일 때는 어디를 볼까?"
          preview="끊김, 톱니, 갑작스러운 0, trap 누락, 뒤섞인 로그 시각마다 먼저 볼 곳이 다르다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              <strong>그래프가 군데군데 비어 있다.</strong> 감시 서버가 답을 못 받은 것이다. 장비 CPU가 높아 답이 늦었는지, 한 번에 너무 많은 값을 묻는지, 중간 방화벽이 UDP 161을 막는지 본다.
            </p>
            <p className="leading-7">
              장비가 정말 내려간 것과 구분하려면 같은 시각의 로그와 다른 감시 수단을 견준다.
            </p>
            <p className="leading-7">
              <strong>바쁜 시간에만 낮게 나오는 톱니.</strong> 4절의 32비트 한 바퀴다. 감시 서버가 읽는 항목을 64비트로 바꾼다.
            </p>
            <p className="leading-7">
              <strong>어느 순간 엄청나게 큰 값이 한 점 찍힌다.</strong> 장비가 재부팅해 카운터가 0부터 다시 시작했는데 감시 서버가 한 바퀴 돈 것으로 계산한 경우다. 장비가 켜진 뒤 지난 시간 값을 함께 읽어, 그 값이 줄었으면 그 점을 버리게 한다.
            </p>
            <p className="leading-7">
              <strong>그래프는 나오는데 trap이 안 온다.</strong> 방향이 반대인 길을 확인한다. 장비에 trap 받을 주소가 설정돼 있는지, 장비에서 감시 서버의 UDP 162로 가는 길이 열려 있는지, v3라면 trap용 사용자 설정이 맞는지 본다.
            </p>
            <p className="leading-7">
              <strong>로그의 앞뒤가 맞지 않는다.</strong> 장비 시계부터 본다. 시간 서버와 동기가 풀린 장비가 하나만 있어도 그 장비의 줄이 엉뚱한 자리에 끼어든다.
            </p>
            <p className="leading-7">
              <strong>모든 장비가 동시에 조용해졌다.</strong> 장비들이 아니라 감시 서버나 감시 서버로 가는 길이 죽었을 수 있다. 감시가 꺼진 것을 알아채는 장치는{" "}
              <Link to="/cs/cloud/observability-oncall#why-two">관측과 온콜</Link>이 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            순서는 늘 같다. 숫자가 틀렸는지(감시 쪽) 먼저 가르고, 맞다면 지난 값과 달라진 카운터를 찾아 그 시각의 로그와 설정 변경을 맞춰 본다. 그러고도 남는 것은 이 방법들이 닿지 않는 곳이다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 이 방법이 보지 못하는 것과 버전 차이</h2>
        <ShortExplainer spec={LIMIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            주기적으로 묻는 방식의 한계는 주기 그 자체다. 1분으로 줄여도 9절의 10밀리초는 보이지 않는다. 버린 패킷 카운터는 "있었다"는 것만 알려 줄 뿐 언제, 어느 흐름이었는지는 말하지 않아, 그 답이 필요하면 다른 도구를 더한다.
          </p>
          <p className="leading-7">
            카운터는 양만 센다. 누가 누구에게 보냈는지는 지나가는 패킷의 일부를 뽑아 보내는 표본 방식이나 흐름 단위 기록으로 보고, 사용자가 느끼는 지연과 손실은 실제 서비스처럼 요청을 보내 재는 능동 측정으로 본다.
          </p>
          <p className="leading-7">
            장비가 값을 초 단위로 밀어 보내는 스트리밍 방식(streaming telemetry)은 주기의 한계를 줄여 주지만, 지원 범위와 설정 방법이 제조사와 버전에 따라 크게 다르다.
          </p>
        </div>
        <ProgressiveDetail
          title="버전과 장비에 따라 달라지는 것"
          preview="SNMP 버전, 카운터 이름, 심각도 설정의 방향, 로그 형식은 장비마다 확인해야 한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              SNMP 버전 1은 64비트 카운터와 여러 줄 한 번에 묻기가 없어 지금의 빠른 선에는 맞지 않는다. 버전 2c와 3은 주고받는 동작이 같고 믿는 방식만 다르다. v3의 인증·암호화 알고리즘은 표준 문서가 처음 정한 것 뒤로 더 강한 것이 추가되어 왔고, 장비가 어디까지 지원하는지는 버전마다 다르다.
            </p>
            <p className="leading-7">
              표준 목록(IF-MIB)에 있는 값은 어느 장비에서나 같은 주소로 읽히지만 온도, 팬, 전원, 버퍼, 큐 깊이는 대부분 제조사 목록에 있다. 같은 "버린 패킷"도 장비에 따라 큐별로 따로 세거나 원인별로 나눠 센다. 11절의 IOS 계열 출력은 형식의 한 예일 뿐이다.
            </p>
            <p className="leading-7">
              syslog는 오래된 형식(BSD 형식)과 RFC 5424 형식이 함께 쓰인다. 오래된 형식에는 연도와 시간대가 없어 수집하는 쪽에서 채우거나 장비 설정으로 보완한다. TCP 전송의 포트와 줄 구분 방식도 구현마다 달라 양쪽을 맞춰야 한다.
            </p>
            <p className="leading-7">
              여기 나온 숫자 가운데 표본 값(20억, 132.5억), 버퍼 1 MB, CRC 120과 4,620, 지연 네 값, 평소 범위와 경보 선은 설명을 위한 가정이다. 실제 선은 그 선의 기록으로 정한다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            지켜보기는 고장을 막지는 못하고, 고장을 빨리 알고 빨리 좁히게 해 준다. 좁히는 순서 자체는{" "}
            <Link to="/cs/cloud/network-fault-isolation">망 고장 좁히기</Link>로 이어진다. 마지막 질문들에서 숫자를 바꿔 보면 각 칸이 무엇을 움직이는지 확인할 수 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 포트가 10G였고 두 표본이 그대로 20억, 132.5억 바이트였다면 사용률은 몇 %일까? 그 포트의 카운터가 32비트였다면 5분 주기로 읽은 값을 믿을 수 있을까? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            링크가 10초 끊겼다가 붙었다. 5분 주기 polling, trap, syslog 가운데 이 일을 알려 줄 수 있는 것은 무엇이고, 각각 어떤 경우에 놓칠까? (답: 5절, 7절)
          </p>
          <p className="leading-7">
            9절에서 나가는 포트를 10G로 바꾸면 같은 10밀리초 몰림에서 버려지는 양은 얼마가 될까? 반대로 포트는 그대로 두고 버퍼만 4 MB로 키우면 어떻게 될까? (답: 9절)
          </p>
        </div>
      </section>
    </>
  );
}
