import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CacheResidueViz from "./viz/CacheResidueViz";
import ServedCertViz from "./viz/ServedCertViz";
import { EX_GAPS, EX_NAMES } from "./viz/section-flows.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 47일 인증서(31일째 갱신, 16일 여유)를 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 바꾸는 장치와 재는 장치를 따로 두는 이유</h2>
        <ShortExplainer spec={EX_GAPS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            갱신을 비율로 고쳐도 인증서 장애는 난다. 현장에서는 이것을 깜빡한 일 하나로 뭉치지 않고 네 갈래로 나누는데, 갱신을 안 한 경우, 파일은 바뀌었는데 프로세스가 새 파일을 안 읽은 경우, 함께 보내는 중간 인증서 묶음이 낡은 경우, 나를 부르는 쪽의 신뢰 목록이 낡은 경우다.
          </p>
          <p className="leading-7">
            나누는 이유는 공개 사례가 갈래마다 흩어져 있어서다. Teams 2020, Starlink 2023, Ericsson 2018은 첫 갈래였지만, 2020년 AddTrust 루트와 2021년 Let&apos;s Encrypt 옛 루트가 만료됐을 때는 서버 인증서가 멀쩡한데도 연결이 끊겼다. 하나로 뭉치면 자동 갱신을 붙였으니 끝이라는 잘못된 결론이 나온다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">파일은 새것인데 내보내는 것은 옛것</h3>
          <p className="leading-7">
            웹 서버나 메일 서버 프로세스는 대개 시작할 때 인증서를 메모리에 올리므로, 디스크의 파일이 바뀌어도 다시 읽기 전까지는 옛 인증서를 계속 내보낸다. cert-manager 문서도 시작할 때만 읽는 앱은 재시작해야 새 인증서를 쓴다고 적고, 재시작이나 자동 재로드 도구를 권한다.
          </p>
          <p className="leading-7">
            한 자체 호스팅 포럼에는 2026년 1월에 인증서가 또 만료됐다는 글이 올라와 있다(경험담). 갱신은 호스트를 재부팅하거나 재빌드할 때만 실제로 일어났고, 컨테이너 안에서 고친 설정은 업데이트 뒤 원래대로 돌아가 있었다. 갱신 장치는 있었는데 그 결과가 서비스에 닿지 않은 것이다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">중간 인증서와 상대편 신뢰 목록</h3>
          <p className="leading-7">
            2021년 9월 중간 인증서 R3가 만료될 때, 새 서버 인증서에 옛 R3를 붙여 보낸 서버는 우회 경로를 못 찾는 클라이언트에서 실패했다. 사후 분석을 쓴 보안 연구자는 새 서버 인증서를 받을 때마다 묶음 전체를 바꾸라는 결론을 내렸다.
          </p>
          <p className="leading-7">
            상대편이 낡은 경우는 더 까다롭다. AddTrust와 DST Root CA X3가 만료됐을 때 모두 OpenSSL 1.0.x 같은 오래된 클라이언트가 만료된 경로를 골라 실패했고, 그래서 권고도 서버가 아니라 부르는 쪽을 향했다. OpenSSL은 1.1.0 이상으로 올리고, API 운영자는 모든 클라이언트가 새 루트를 믿는지 확인하라는 내용이었다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">알림 메일은 이미 끊겼다</h3>
          <p className="leading-7">
            Let&apos;s Encrypt는 2025년 6월 4일부터 만료 알림 메일을 보내지 않는다. 자동 갱신이 보편화됐고, 수백만 개의 메일 주소를 보관하는 일이 개인정보 원칙과 맞지 않으며, 해마다 수만 달러가 든다는 것이 이유였고 대신 외부 감시를 권했다.
          </p>
          <p className="leading-7">
            메일이 오던 시절에도 받는 사람이 문제였다. Teams 장애 토론에서 한 운영자는 알림이 퇴사자에게 가거나, 메일링 리스트에서 서로 남이 하겠거니 한다고 썼다(경험담). 만료된 인증서를 보면 기술 고장보다 조직 고장을 먼저 의심한다는 말도 덧붙였다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">도메인은 카드와 함께 만료된다</h3>
          <p className="leading-7">
            도메인 이름도 같은 두 갈래를 탄다. 자동 갱신은 결제 카드가 만료되면 조용히 실패하는데, 도메인은 몇 년씩 길게 등록해 두니 그사이 카드가 바뀌기 쉽다. 그래서 자동 갱신과는 별개로 만료일 자체를 바깥에서 조회해 감시하고, 카드 만료일도 같은 목록에 넣는다.
          </p>
          <p className="leading-7">
            2017년 7월 마케팅 자동화 회사 Marketo가 자사 도메인 갱신을 놓쳤다. CEO는 자동 갱신 절차의 오류와 사람의 실수가 겹쳤다고 밝혔고, 도메인 전문가인 고객이 먼저 알아채 갱신비 38달러와 복원 수수료 35.99달러를 내고 되살렸다. 바깥에서 재는 장치가 회사 안에는 없었던 셈이다.
          </p>
          <p className="leading-7">
            ICANN의 만료 복구 정책은 일반 최상위 도메인의 레지스트라에게 만료 약 1개월 전과 1주 전 알림을 요구하고, 삭제 전 갱신 기간의 마지막 8일 이상은 DNS 응답을 일부러 끊게 한다. 등록자가 눈치채게 하려는 장치이니, 유예 기간은 이름을 되찾을 기간이지 서비스가 도는 기간이 아니다.
          </p>
        </div>
        <div className="my-8">
          <CacheResidueViz />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            Marketo의 일은 되살린 뒤에도 끝나지 않았다. ThousandEyes 분석에 따르면 외부 측정상 장애는 태평양 시각 오전 4시 25분에 시작됐고, Marketo가 알아챈 오전 7시와는 약 2시간 35분 차이가 난다(계산). 둘을 한 발생 시각으로 섞지 않아야 인지가 얼마나 늦었는지가 보인다.
          </p>
          <p className="leading-7">
            만료 처리용 네임서버는 어떤 이름을 물어도 동작하지 않는 IP 하나를 돌려줬고, 그 NS 레코드의 TTL은 거의 이틀이었다. 38개국 리졸버 약 1,700개를 조회해 보니 장애 약 6시간 뒤에도 약 30%, 약 31시간 뒤에도 약 11%가 그 가짜 IP를 답했다.
          </p>
          <p className="leading-7">
            그 이틀은 Marketo가 정한 값이 아니라 만료 처리를 맡은 쪽이 준 값이다. 그러니 교훈은 내 TTL을 낮추라는 것이 아니라, 만료되는 순간 남이 정한 긴 TTL로 세상의 캐시가 오염된다는 것이다(해석). 도메인 만료의 장애 시간은 갱신까지가 아니라 캐시가 빠질 때까지다.
          </p>
          <p className="leading-7">
            결국 바꾸는 장치는 언젠가 조용히 실패하고, 그 실패는 대개 결과가 서비스에 닿는 마지막 한 칸에서 난다. 구조는 여기서 정리되므로, 남은 일은 이 칸들에 실무에서 쓰는 이름을 붙이는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 갱신하고 재는 부품의 실무 이름</h2>
        <ShortExplainer spec={EX_NAMES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">부품이 하는 일은 앞에서 정했으니 이제 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "ACME 클라이언트와 갱신 타이머",
              description: "인증기관에 자동으로 인증서를 요청하고 갱신하는 프로그램으로, Certbot, acme.sh, 쿠버네티스의 cert-manager가 대표적이다.",
              example: "Certbot은 설치할 때 systemd 타이머를 만들어 하루 2회 돌면서 만료가 30일 이내인 인증서를 갱신한다. 남은 기간으로 판단하므로 3절의 고정 주기보다 수명 변화에 강하다.",
              boundary: "타이머 동작은 OS마다 달라 설치한 서버에서 직접 확인한다. 갱신만 할 뿐 서버를 다시 읽게 하지는 않는다.",
            },
            {
              term: "ARI(ACME Renewal Information)",
              description: "이 인증서를 언제 갱신하라고 인증기관이 알려 주는 ACME 확장이다.",
              example: "Let's Encrypt는 고정 60일 주기 대신 ARI를 쓰거나 수명의 2/3 지점에 갱신하라고 권한다.",
              boundary: "클라이언트가 ARI를 지원해야 하며, 인증기관이 일정을 앞당기면 갱신도 앞당겨진다.",
            },
            {
              term: "도메인 검증(DCV)과 재사용 기간",
              description: "인증서를 요청한 쪽이 그 도메인을 정말 쥐고 있는지 DNS 레코드나 HTTP 파일로 증명하는 절차와, 한 번 통과한 증명을 다시 쓸 수 있는 기간이다.",
              example: "CA/B Forum 일정상 2029-03-15부터 재사용 기간은 10일이고, Let's Encrypt는 2028-02-16부터 7시간으로 줄인다. 사실상 갱신할 때마다 검증을 다시 통과해야 한다.",
              boundary: "DNS 검증을 자동으로 하려면 DNS API 토큰이 늘 살아 있어야 하므로, 그 토큰의 만료와 권한도 날짜 목록에 들어간다.",
            },
            {
              term: "전체 체인(fullchain)과 중간 인증서",
              description: "서버 인증서와, 그것을 루트까지 이어 주는 중간 인증서를 함께 보내는 묶음이다.",
              example: "Let's Encrypt는 백업 중간 인증서를 두고, 언제든 예고 없이 그쪽으로 발급을 시작할 수 있다고 적어 둔다.",
              boundary: "중간 인증서 파일을 설정에 따로 박아 두면 서버 인증서만 바뀌고 묶음은 낡는다.",
            },
            {
              term: "신뢰 저장소(trust store)",
              description: "클라이언트가 믿는 루트 인증서 목록이다. OS의 ca-certificates 패키지, 브라우저, 언어 런타임이 각각 들고 있다.",
              example: "2021년 DST Root CA X3가 만료됐을 때 새 루트를 모르는 오래된 기기와 OpenSSL 1.0.x가 실패했다.",
              boundary: "업데이트가 끊긴 임베디드 기기의 목록은 서버 쪽에서 바꿀 수 없다.",
            },
            {
              term: "배포 훅(deploy hook)과 다시 읽기",
              description: "갱신이 성공한 직후 웹 서버에 새 파일을 읽으라고 신호를 보내는 단계다.",
              example: "Certbot의 --deploy-hook, acme.sh의 --reloadcmd \"systemctl reload nginx\", 쿠버네티스의 kubectl rollout restart나 Reloader가 이 일을 한다.",
              boundary: "훅이 있어도 컨테이너를 재빌드하면서 설정이 되돌아가면 사라지므로, 결과는 바깥 측정으로 확인한다.",
            },
            {
              term: "probe_ssl_earliest_cert_expiry",
              description: "Prometheus blackbox exporter가 실제 엔드포인트에 TLS로 붙어 얻는 값으로, 체인 안에서 가장 먼저 만료되는 인증서의 만료 시각이다.",
              example: "여기서 time()을 빼면 서빙 중인 인증서의 남은 초가 나온다. earliest라서 중간 인증서 만료도 함께 잡힌다.",
              boundary: "내가 보는 엔드포인트만 잰다. 나를 부르는 클라이언트의 신뢰 저장소 문제는 이 값으로 보이지 않는다.",
            },
            {
              term: "레지스트라, ERRP, 복구 유예(RGP)",
              description: "도메인을 파는 등록 대행사, 만료 뒤의 알림과 DNS 차단을 정한 ICANN 정책, 삭제 뒤 30일 동안 되찾을 수 있는 기간이다.",
              example: "복구 유예 동안에는 DNS가 꺼져 있고 이전도 안 되며 복원 수수료가 붙는다.",
              boundary: "정책은 일반 최상위 도메인 기준이다. .kr 같은 국가 도메인은 레지스트리 규칙을 따로 본다.",
            },
            {
              term: "TTL과 NS 레코드",
              description: "리졸버가 DNS 답을 캐시해 두는 시간과, 어느 네임서버에 물어야 하는지 알려 주는 레코드다.",
              example: "AWS Route 53 이전 가이드는 NS 레코드의 전형적 TTL을 172800초, 곧 2일로 본다. Marketo의 오염된 NS도 거의 이틀이었다.",
              boundary: "이미 캐시된 답은 캐시될 때의 TTL로 살아 있어서, 나중에 TTL을 낮춰도 그 답에는 소용이 없다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 2/3 지점이 ARI가 없을 때의 갱신 규칙이고, 4절에서 끊겼던 마지막 칸이 배포 훅이다. 이 이름들을 들고 47일 인증서 한 장의 갱신을 처음부터 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 31일째 갱신이 성공했는데 33일째 경보가 울린 이유</h2>
        <ServedCertViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 47일 인증서를 다시 쓴다. 수명의 2/3 지점인 31일째에 갱신하도록 고쳤고, 경고는 남은 14일에, 긴급은 7일에 건다(가정). 31일째 갱신 로그가 성공인데 33일째에 경고가 울렸다면 어디서 끊긴 것일까?
          </p>
          <p className="leading-7">
            31일째에 ACME 클라이언트가 깨어나 새 인증서를 요청한다. 0일째 통과한 도메인 검증은 재사용 기간 10일이 지나 쓸 수 없으므로, 클라이언트는 DNS API 토큰으로 TXT 레코드를 만들어 검증을 다시 통과한다. 토큰이 만료돼 있었다면 갱신은 여기서 멈췄을 것이다.
          </p>
          <p className="leading-7">
            검증을 통과하자 새 인증서가 디스크에 쓰였고, 파일의 만료일만 보면 47일이 남았다. 그런데 이번 주에 컨테이너를 다시 빌드하면서 배포 훅 설정이 빠졌다고 해 보자(가정). 웹 서버는 메모리에 든 옛 인증서를 계속 내보내는데, 그 인증서는 16일이 남았다.
          </p>
          <p className="leading-7">
            파일 날짜를 보는 감시는 조용하고, 바깥에서 실제로 TLS 연결을 맺는 probe만 다른 숫자를 보는데, 33일째에 서빙 중인 인증서의 남은 기간이 14일에 닿아 경고가 울린다. 갱신 시점(16일 남음)보다 아래에 경고선을 둔 덕에, 이 경고는 헛경보가 아니라 무언가 끊겼다는 신호다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 파일과 서빙 인증서의 남은 기간"
          question="31일째에 파일만 갱신되고 다시 읽기가 빠졌다면, 바깥 측정은 언제 무엇을 알려 줄까?"
          scope="47일 인증서 한 장, 엔드포인트 하나, 바깥에서 재는 probe 하나만 센다. 경고 14일·긴급 7일은 가정이다."
          steps={[
            {
              label: "갱신 시점",
              expression: "47일 × 2/3",
              result: "약 31일째",
              reason: "3절과 같은 비율 규칙이다.",
            },
            {
              label: "도메인 검증을 다시 하나",
              expression: "31일 − 0일 = 31일 > 재사용 10일",
              result: "다시 검증",
              reason: "0일째 통과한 검증은 이미 재사용 기간을 넘었다. DNS API 토큰이 살아 있어야 한다.",
            },
            {
              label: "31일째 서빙 인증서의 남은 기간",
              expression: "47일 − 31일",
              result: "16일",
              reason: "다시 읽기가 빠져 옛 인증서가 계속 나가는데, 파일 쪽은 47일로 보인다.",
            },
            {
              label: "경고가 울리는 날",
              expression: "31일째 + (16일 − 14일)",
              result: "33일째",
              reason: "남은 기간이 경고선 14일에 닿는 날이다. 정상이라면 31일째에 47일로 뛰어 경고가 울리지 않았어야 한다.",
            },
            {
              label: "다시 읽은 뒤 33일째 남은 기간",
              expression: "47일 − (33일 − 31일)",
              result: "45일",
              reason: "새 인증서는 31일째에 발급됐으므로 이틀이 지난 45일이 남고, 경고가 풀린다.",
            },
          ]}
          conclusion="파일의 남은 기간(45일)과 서빙 인증서의 남은 기간(14일)이 갈린 순간이 바로 끊긴 칸이다. 바깥 측정이 없었다면 47일째에 Teams와 같은 장애가 났을 것이다."
          caveats={[
            "47일·2/3·10일은 공개 일정과 권고의 값이고, 14일·7일 경고선과 훅 누락은 계산을 보이려고 정한 가정이다.",
            "probe는 그 엔드포인트가 내보내는 체인만 본다. 클라이언트의 낡은 신뢰 저장소는 따로 점검한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            경고를 받은 운영자는 먼저 디스크의 파일과 서빙 중인 인증서를 나란히 본다. 파일은 새것인데 서빙이 옛것이면 원인은 다시 읽기 쪽이다. 웹 서버를 다시 읽게 하자 probe 값이 45일로 뛰었고, 컨테이너 빌드 정의에는 훅을 되돌려 넣었다.
          </p>
          <p className="leading-7">
            경고가 없었다면 이야기는 달라진다. 40일째의 긴급선 7일도 놓치면 47일째에 인증서가 만료되고 사용자 화면에는 연결 오류만 뜬다. 그때 처음 들여다보는 사람은 갱신 로그가 성공이라서 원인을 엉뚱한 곳에서 찾는다.
          </p>
          <p className="leading-7">
            인증서 한 장을 따라가 보면 갱신 성공과 서비스 정상 사이에 검증, 파일, 다시 읽기, 체인의 네 칸이 있었다. 그렇다면 이 판단의 근거가 된 일정과 정책은 원문에 어떻게 적혀 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
