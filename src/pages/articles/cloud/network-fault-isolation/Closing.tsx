import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECORD_SHORT } from "./viz/tools.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RECORD: readonly { name: string; body: string }[] = [
  { name: "상황", body: "09:10 3층에서 '인터넷이 안 된다'는 신고. 외부 사이트 일부가 열리다 멈춤. 내부 시스템은 정상." },
  { name: "영향", body: "3층 사용자 약 40명(가정), 09:10~10:05의 55분 동안 외부 서비스의 큰 응답(로그인 뒤 화면, 파일 내려받기)이 멈춤. 메신저 같은 짧은 요청은 됨." },
  { name: "분석", body: "선·주소·이웃 찾기·문 ping 정상(09:15). 외부 주소 443 연결 성공, 이름 해석 정상(09:20) → 경로·방화벽 정책·DNS 배제. curl이 첫 인사 뒤 멈춤. ping -M do -s 1472 실패, -s 1372 성공(09:40) → 길의 상한 1400 확인. 전날 18:00 회선 교체 기록과 일치." },
  { name: "원인", body: "새 회선 구간의 MTU가 1400인데 경계 장비에 MSS 조정이 빠졌고, 바깥 서버 쪽으로 가는 '쪼개야 함' ICMP가 길에서 막혀 1500바이트 응답이 버려짐. 근거: 크기별 ping 결과, 서버 방향 캡처의 반복 재전송." },
  { name: "조치", body: "10:00 경계 장비에서 지나가는 SYN의 MSS를 1360으로 고쳐 쓰도록 설정. 바꾼 줄과 되돌리는 방법을 변경 기록에 남김." },
  { name: "결과", body: "10:05 같은 curl 요청이 끝까지 완료. 3층 사용자 두 명에게 확인. 캡처의 SYN에 mss 1360이 찍히는 것 확인." },
  { name: "예방", body: "회선 작업 점검표에 '크기 1472 ping과 큰 파일 내려받기' 추가(망 담당, 이번 주). 경계 장비의 ICMP 정책에서 '쪼개야 함' 종류 허용 검토(보안 담당, 이달 말)." },
];

/** 본문 대응: 6(incident-record, 3절·8절 사례를 틀에 적음) → 7(limits) → review(prediction-questions). */
export default function Closing() {
  return (
    <>
      <section id="incident-record" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 고친 뒤에는 일곱 칸으로 적습니다</h2>
        <ShortExplainer spec={RECORD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            고장이 풀리면 기록은 미루기 쉽습니다. 하지만 같은 고장은 다시 오고, 그때 대응하는 사람은 내가 아닐 수 있습니다. 기록의 목적은 다음 사람이 55분을 5분으로 줄이게 하는 것입니다. 그러려면 무엇을 봤고 무엇을 배제했는지가 원인만큼 중요합니다. 아래는 이 글의 사례를 일곱 칸에 적은 것입니다.
          </p>
        </div>
        <dl className="my-6 divide-y divide-border rounded-lg border border-border bg-card text-sm">
          {RECORD.map((row) => (
            <div key={row.name} className="grid gap-1 p-4 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-4">
              <dt className="font-semibold text-foreground">{row.name}</dt>
              <dd className="leading-7 text-muted-foreground">{row.body}</dd>
            </div>
          ))}
        </dl>
        <div className={PROSE}>
          <p className="leading-7">
            칸마다 지킬 것이 있습니다. 상황과 영향에는 시각과 숫자를 씁니다. "잠깐 느렸음"이 아니라 "55분, 약 40명"입니다. 분석에는 시각을 붙여 순서대로 적고, 틀렸던 가설도 지우지 않습니다. 다음 사람이 같은 곳을 다시 의심하지 않게 하기 위해서입니다.
          </p>
          <p className="leading-7">
            빨리 좁혀진 대목과 시간이 오래 걸린 대목도 여기에 함께 적습니다. 이 사례에서는 여섯 칸 확인이 10분 만에 끝난 것이 잘된 점이고, 크기를 의심하기까지 20분이 걸린 것이 늦어진 지점입니다. 원인에는 반드시 근거를 붙입니다. 근거 없는 원인은 추측이고, 추측으로 닫은 고장은 다시 열립니다.
          </p>
          <p className="leading-7">
            조치와 결과를 나누는 까닭은 "바꿨다"와 "나았다"가 다른 사실이기 때문입니다. 무엇을 바꿨는지는 되돌릴 수 있을 만큼 구체적으로, 나았다는 것은 어떤 확인으로 판단했는지와 함께 적습니다. 예방에는 할 일마다 담당과 기한을 붙입니다. 이름과 날짜가 없는 할 일은 대부분 실행되지 않습니다.
          </p>
          <p className="leading-7">
            한 가지 더 있습니다. 기록은 사람을 탓하는 글이 아닙니다. "작업자가 확인을 빠뜨렸다"로 끝내면 다음 작업자도 똑같이 빠뜨립니다. "점검표에 그 확인이 없었다"로 적어야 고칠 것이 생깁니다. 그때 그 판단이 왜 합리적으로 보였는지를 적는 것도 같은 이유입니다.
          </p>
        </div>
        <CitationBlock
          source="Google SRE 책 · Postmortem Culture: Learning from Failure (2026-12-24 확인)"
          citeKey={5}
          type="paper"
          href="https://sre.google/sre-book/postmortem-culture/"
        >
          사후 검토는 사건의 영향, 완화·해결을 위해 한 일, 근본 원인, 재발을 막을 후속 조치를 적은 기록이며, 개인을 비난하지 않고 사건에 기여한 원인을 찾는 데 초점을 두어야 한다고 설명합니다.
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            사후 검토를 언제 쓰고 어떻게 검토하는지는{" "}
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#postmortem">사후 검토 절</Link>이, 장애가 진행되는 동안의 역할 나누기와 알림은{" "}
            <Link to="/cs/gpu/dc-incident-response">데이터센터 장애 대응</Link>이 다룹니다. 기록까지 끝났으면 이 순서가 닿지 않는 곳을 짚고 마칩니다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 이 순서가 잘 맞지 않는 경우</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래에서 위로 한 칸씩 올라가는 방법은 "계속 안 되는" 고장에 가장 잘 맞습니다. 됐다 안 됐다 하는 고장에서는 확인하는 순간에 모든 칸이 통과해 버립니다. 이때는 순서보다 기록이 필요합니다. 안 되는 순간의 시각을 모으고, 그 시각의 장비 카운터와 로그를 맞춰 봅니다. 평소 값을 쌓아 두는 방법은{" "}
            <Link to="/cs/cloud/network-device-monitoring-snmp-syslog">네트워크 장비 지켜보기</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            "느리다"도 이 순서만으로는 좁혀지지 않습니다. 여섯 칸이 모두 통과한 채로 느릴 수 있기 때문입니다. 느림은 손실, 지연, 좁은 구간, 서버 자신의 처리 시간 가운데 어느 것인지부터 숫자로 갈라야 하고, 서버 쪽은{" "}
            <Link to="/cs/cloud/linux-server-interview-incident-map#picture">리눅스 서버 장애 지도</Link>의 순서로 봅니다.
          </p>
        </div>
        <ProgressiveDetail
          title="환경과 버전에 따라 달라지는 것"
          preview="명령 이름, 기본 시간 제한, 가상 망의 층, 내가 볼 수 없는 구간이 달라집니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이 글의 서버 쪽 명령은 Linux의 iproute2, iputils 도구 기준입니다. 다른 운영체제는 명령 이름과 출력이 다르고, SYN 재전송 횟수 같은 기본값도 다릅니다. 스위치 명령은 Cisco IOS 계열 형식을 예로 들었을 뿐이며 제조사와 버전마다 다릅니다.
            </p>
            <p className="leading-7">
              가상 머신과 컨테이너 환경에서는 "물리" 칸 아래에 가상 스위치와 터널이 한 겹 더 있습니다. 클라우드에서는 보안 그룹과 경로표가 방화벽과 라우터 자리를 대신하고, 중간 장비에서 패킷을 잡을 수 없어 흐름 기록에 기대야 합니다. 순서는 같지만 칸마다 보는 화면이 달라집니다.
            </p>
            <p className="leading-7">
              IPv6에서는 이웃 찾기가 ARP 대신 ICMPv6로 이루어지므로 ICMPv6를 통째로 막으면 같은 망 안의 통신부터 깨집니다. 주소도 한 인터페이스에 여러 개가 붙는 것이 정상이라, 어느 주소로 나가는지를 ip route get으로 꼭 확인합니다.
            </p>
            <p className="leading-7">
              예로 든 주소, 인원 40명, 시각, 구간 상한 1400은 모두 설명을 위한 가정입니다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            그래도 뼈대는 바뀌지 않습니다. 범위를 묻고, 아래에서 위로 올라가고, 처음 실패한 칸에서 멈추고, 본 것을 적습니다. 마지막 절의 질문으로 사례의 조건을 바꿔 보면 어느 칸에서 멈추게 되는지 스스로 확인할 수 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 서버에서 ip neigh show 10.0.10.1이 FAILED로 나왔습니다. 그 위 칸인 외부 주소 ping과 이름 해석은 각각 어떻게 될까요? 어느 칸부터 고쳐야 할까요? (답: 1절, 6절)
          </p>
          <p className="leading-7">
            같은 서버로 연결을 시도했더니 한 번은 즉시 refused가 뜨고, 다른 날은 2분쯤 멈췄다가 timed out이 떴습니다. 각각 서버의 캡처에서 무엇이 보일 것으로 예상하나요? (답: 7절, 9절)
          </p>
          <p className="leading-7">
            8절의 구간 상한이 1400이 아니라 1450이었다면 통과하는 ping의 -s 값과 고쳐 쓸 MSS는 각각 얼마일까요? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
