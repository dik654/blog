import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import { EX_SOURCE, EX_OPERATIONS } from "./viz/section-flows.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const MONITOR_CONFIG = `# 서빙 인증서 남은 기간 경보 (예시)
- alert: TLSCertExpiringSoon
  expr: (probe_ssl_earliest_cert_expiry - time()) < 86400 * 14
  labels: { severity: warning }
- alert: TLSCertExpiryCritical
  expr: (probe_ssl_earliest_cert_expiry - time()) < 86400 * 7
  labels: { severity: page }

# 갱신이 성공하면 웹 서버가 새 파일을 읽게 함 (예시)
certbot renew --deploy-hook "systemctl reload nginx"`;

const NORMAL_READING = `# 33일째, 다시 읽은 뒤 (예시 출력)
대상                     파일 남은 일수   서빙 남은 일수   상태
https://shop.example     45              45              정상
https://api.example      45              45              정상`;

const FAULT_READING = `# 33일째, 컨테이너 재빌드로 배포 훅이 빠진 뒤 (예시 출력)
대상                     파일 남은 일수   서빙 남은 일수   상태
https://shop.example     45              14              경고 · 파일과 서빙이 다름
https://api.example      45              45              정상`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(47일 인증서, 31일째 갱신, 33일째 경고)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 일정과 정책의 원문이 실제로 말하는 것</h2>
        <ShortExplainer spec={EX_SOURCE} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞에 나온 숫자 가운데 어떤 것은 표준과 정책이 정하고 어떤 것은 운영자가 정한다. 원문 몇 줄을 읽으면 그 경계가 드러난다.
          </p>
        </div>

        <div id="source-cabf-schedule" className="scroll-mt-20">
          <CitationBlock
            source="CA/Browser Forum · Ballot SC-081v3 결과 (2025-04-11)"
            citeKey={1}
            href="https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/"
          >
            공개 TLS 인증서의 최대 수명과 도메인 검증 재사용 기간을 2026-03-15에 200일, 2027-03-15에 100일, 2029-03-15에 수명 47일·재사용 10일로 줄인다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              투표에서 인증기관 측은 25곳이 찬성하고 반대는 0, 기권은 5곳이었으며 브라우저 측 4개사는 모두 찬성했다. 그전까지 최대 수명은 398일이었고, 3절의 47일과 6절의 재사용 10일이 이 일정에서 나온다.
            </p>
            <p className="leading-7">
              47일이면 1년에 여덟 번 넘게 갱신해야 한다. 티켓을 끊고 결재를 받아 손으로 올리는 절차는 1년에 한 번일 때나 버틸 만했다. 일정을 단계적으로 둔 이유도 여기 있는데, 200일과 100일 구간 동안 수동 절차를 자동화로 옮기라는 뜻이다.
            </p>
          </div>
        </div>

        <div id="source-le-45-days" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Let's Encrypt · Decreasing Certificate Lifetimes to 45 Days (2025-12-02)"
            citeKey={2}
            href="https://letsencrypt.org/2025/12/02/from-90-to-45"
          >
            2026-05-13 선택형 tlsserver 프로필에서 45일 발급, 2027-02-10 기본 classic 프로필 64일·인가 재사용 10일, 2028-02-16 classic 45일·인가 재사용 7시간. 고정 60일 주기 갱신은 부족해지므로 ARI나 수명의 2/3 지점 갱신을 권한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 인증기관은 업계 상한보다 1년 먼저 45일로 간다. 그래서 3절의 공백은 2029년이 아니라 기본 프로필이 45일이 되는 2028년 2월에 먼저 온다. Let&apos;s Encrypt가 DNS 레코드를 한 번만 만들면 되는 새 검증 방식을 2026년에 내놓겠다고 한 것도, 재사용 기간이 7시간으로 줄면 매번 검증하는 부담이 커지기 때문이다.
            </p>
          </div>
        </div>

        <div id="source-helme-bundle" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Scott Helme · Let's Encrypt Root Expiration – Post-Mortem"
            citeKey={3}
            href="https://scotthelme.co.uk/lets-encrypt-root-expiration-post-mortem/"
          >
            <q>the whole certificate bundle should be updated each and every time you get a new server certificate!</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 사후 분석에는 IIS가 만료된 R3를 계속 쓰다가 서버를 재시작하고서야 고쳐졌다는 사례도 있다. 묶음을 바꾸는 일과 프로세스가 그것을 다시 읽는 일이 둘 다 있어야 한다는 뜻이며, 6절의 다시 읽기 누락과 같은 칸이다.
            </p>
          </div>
        </div>

        <div id="source-thousandeyes-ttl" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="ThousandEyes · What Happened When Marketo's Domain Name Expired? (2017-07-26)"
            citeKey={4}
            href="https://www.thousandeyes.com/blog/what-happened-when-marketos-domain-name-expired"
          >
            <q>long TTLs can directly increase the recovery time of a DNS-related outage</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 글이 든 또 하나의 교훈은 갱신 책임을 팀이나 사람에게 분명히 맡기고, 팀원이 바뀔 때 제대로 넘기라는 것이다. 이 분석이 인용한 CEO 메일은 해마다 수천 개의 도메인을 정확히 갱신해 왔지만 본 도메인의 자동 갱신이 실패했다고 적었다. 많이 관리할수록 하나가 빠지기 쉽다.
            </p>
          </div>
        </div>

        <div id="source-cisa-cpg" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="CISA · Cross-Sector Cybersecurity Performance Goals 2.R System Backups"
            citeKey={5}
            href="https://www.cisa.gov/cross-sector-cybersecurity-performance-goals"
          >
            백업은 원본 시스템과 분리해 저장하고, 최소 연 1회 반복해서 시험한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              CISA가 업무 RTO를 만족하는지 시험하라고 했다는 인용이 흔하지만, 가이드와 성과 목표의 원문에서 그 문구는 확인되지 않았다. 원문에 있는 것은 분리 저장과 시험 주기다. 연 1회는 규정 준수의 바닥일 뿐, 백업이 정말 복원되는지 알기에 충분한 주기라는 뜻은 아니다.
            </p>
            <p className="leading-7">
              다섯 원문을 겹치면 경계가 보인다. 인증서 수명과 검증 기간은 표준이 정하고, 갱신 시점과 경고선, 백업 시험의 실제 빈도는 운영자가 정한다. 스스로 정한 숫자는 바깥 측정과 복원 시험으로만 지켜진다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 키와 백업은 실제로 폐기하고 복원해 봐야 안다</h2>
        <ShortExplainer spec={EX_OPERATIONS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            인증서에서 본 원리는 다른 시한폭탄에도 그대로 통한다. 지웠다고 폐기한 것이 아니고, 백업했다고 복원되는 것도 아니다. 감시 설정에서 시작해 키와 백업까지, 현장에서 하는 일과 그 이유를 차례로 보자.
          </p>

          <h3 className="mt-8 text-xl font-semibold">서빙 인증서를 바깥에서 재는 설정</h3>
          <p className="leading-7">
            6절의 경고는 아래 설정에서 나왔다. 남은 기간은 체인에서 가장 이른 만료 시각으로 재고, 경고와 긴급의 두 단계로 나눈다. 경고선 14일은 갱신 시점에 남는 16일보다 아래에 있어서, 이 경고가 울리면 곧 자동화가 실패했다는 뜻이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MONITOR_CONFIG}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_READING}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_READING}</code>
          </pre>
          <p className="leading-7">
            판단을 가르는 것은 두 열의 차이다. 서빙 값만 보면 14일이 남아 여유로워 보이지만, 파일과 견주면 이미 갱신된 인증서가 나가지 않고 있다는 사실이 드러난다. 달력 알림을 버리고 서빙 인증서의 남은 기간으로 메일을 보내는 스크립트로 바꿨다고 쓴 운영자도 있다(경험담).
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 고장 출력이 경고에서 멈추지 않고 장애까지 갔다고 치고 한 줄씩 적어 보자(가정).</p>
          <ol>
            <li>증상: 47일째 아침 shop 도메인에서 연결 오류가 나는데 같은 서버의 api 도메인은 정상이다.</li>
            <li>원인: 31일째 갱신은 성공했지만 그 주의 컨테이너 재빌드로 배포 훅이 빠져 웹 서버가 옛 인증서를 내보냈다. 33일째 경고는 개인 메일로만 갔다.</li>
            <li>격리: 디스크의 파일 만료일과 바깥 probe 값을 대상마다 나란히 놓고, 두 값이 다른 대상만 골라낸다.</li>
            <li>복구: 골라낸 대상의 웹 서버를 다시 읽게 하고 probe 값이 45일 이상으로 뛰는지 확인한다.</li>
            <li>재발 방지: 배포 훅을 이미지 정의에 넣고, 경고 수신처를 온콜 채널로 바꾸고, 파일과 서빙 값이 다르면 그 자체로 경고를 건다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">새어 나간 키는 지우기 전에 폐기한다</h3>
          <p className="leading-7">
            키가 커밋됐다는 사실을 안 순간 할 일은 폐기가 1번이고 히스토리 정리가 2번이다. Comparitech가 공개 저장소에 AWS 키를 올린 실험에서는 약 1분 만에 첫 사용이 시작됐고, 다른 실험에서는 1분 안에 인스턴스 생성 호출이 547개 IP에서 1,000번 넘게 들어왔다.
          </p>
          <p className="leading-7">
            봇이 저장소 이벤트를 실시간으로 긁어 가므로, 강제 푸시로 커밋을 지우는 몇 분 사이에 이미 복사된다. 커밋을 지워도 키는 살아 있다. GitGuardian 2026 보고서는 2022년에 탐지된 유효 시크릿의 64%가 4년 뒤에도 유효했다고 집계한다(공개 GitHub 전수 스캔 기준).
          </p>
          <p className="leading-7">
            폐기를 망설이게 만드는 것은 그 키를 어디서 쓰는지 아무도 모른다는 사실이다. AWS IAM이 사용자당 키를 두 개까지 허용하는 이유가 여기 있다. 새 키를 만들고 앱을 옮긴 다음 옛 키의 마지막 사용 시각을 며칠 지켜보고, 지우기 전에 먼저 비활성화한다.
          </p>
          <p className="leading-7">
            핵심은 비활성화다. 삭제는 되돌릴 수 없지만 비활성화는 되돌릴 수 있어서, 깨지는 앱이 나오면 다시 켜고 그 앱을 고치면 된다. 모르는 소비자를 찾아내는 실전 수단은 사실상 이것뿐이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">백업은 복원해 봐야 백업이다</h3>
          <p className="leading-7">
            2017년 1월 31일 GitLab.com에서 엔지니어가 복제 지연을 고치다가 보조 DB가 아니라 주 DB의 데이터 디렉터리를 지웠다. 서비스는 약 18시간 멈췄고 UTC 17:20부터 23:30 사이의 DB 변경분은 영구히 사라졌는데, 프로젝트 약 5,000개, 댓글 약 5,000개, 신규 사용자 약 700명에 해당한다.
          </p>
          <p className="leading-7">
            복구 수단은 여러 개였지만 하나씩 실패했다. 매일 돌던 pg_dump는 9.2 클라이언트로 9.6 서버를 백업하려다 실패해 S3 버킷이 비어 있었고, 실패 알림 메일은 DMARC 설정이 없어 수신 거부됐으며, DB 서버의 디스크 사본 기능마저 꺼진 상태였다.
          </p>
          <p className="leading-7">
            서비스를 살린 것은 6시간 전에 스테이징용으로 손수 떠 둔 LVM 스냅샷이었고, 그것을 운영으로 복사하는 데만 약 18시간이 걸렸다. 백업이 있느냐와는 별개로 복원 시간이 서비스 중단 시간을 정했으며, 이 숫자는 해 봐야만 안다.
          </p>
          <p className="leading-7">
            그래서 백업 성공은 작업의 종료 코드가 아니라 결과물의 크기, 개수, 마지막 시각으로 잰다. 실패 알림을 메일 하나에 맡기지 않고, 정기적으로 실제 복원을 해서 걸린 시간을 적는다. DB 메이저 버전을 올리거나 백업 도구, 암호화 키를 바꾼 직후에는 한 번 더 복원해 보는데, 백업을 깨뜨리는 사건은 백업 시스템 밖에서 일어나기 때문이다.
          </p>
          <p className="leading-7">
            GitLab은 복원한 뒤 DB 시퀀스를 100,000 올렸다. 잃어버린 구간에서 이미 쓰인 ID가 다시 쓰이면 외부에 나간 링크나 웹훅이 엉뚱한 새 객체를 가리키기 때문이다. 복원 절차에는 데이터뿐 아니라 번호 칸의 다음 값도 들어간다.
          </p>
          <p className="leading-7">
            국내 공개 사례도 결론이 같다. 우아한형제들은 빌링 DB 테이블 9개가 지워졌을 때 새벽 6시 전체 백업에 바이너리 로그를 더해 오후 3시까지 되살렸다. RPO를 정한 것은 백업 주기가 아니라 백업과 로그였고, 멈출 시각을 1초만 잘못 잡아도 DROP이 다시 실행된다고 경고한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">백업은 권한이 다른 곳에 둔다</h3>
          <p className="leading-7">
            2014년 6월 소스 코드 호스팅 업체 Code Spaces에서는 클라우드 콘솔 권한을 쥔 공격자가 디스크 스냅샷, 버킷, 머신 이미지를 지웠다. 회사는 오프사이트 백업까지 대부분이 일부 또는 전부 삭제됐다고 밝혔고 문을 닫았다. 다른 리전이라도 같은 계정이면 한 번에 지워진다.
          </p>
          <p className="leading-7">
            그래서 백업은 다른 계정이나 다른 조직에 두고 운영 계정의 관리자 권한으로는 지울 수 없게 한다. 물리적 거리보다 권한의 거리가 중요하다. 2024년 UniSuper 사고에서도 복구를 가능하게 한 것은 삭제 대상 밖에 있던 백업과 제3자 백업 소프트웨어였다.
          </p>
          <p className="leading-7">
            UniSuper 사고 자체도 날짜 문제였다. 운영자가 내부 도구에서 입력값 하나를 비워 두자 아무도 몰랐던 1년 기한이 붙었고, 1년 뒤에 고객 통보 없이 자동 삭제됐다. 파괴적 동작의 기본값이 명시적이어야 하는 이유다.
          </p>
          <p className="leading-7">
            불변 저장소라도 모드를 봐야 한다. S3 Object Lock의 Governance 모드는 우회 권한과 헤더가 있으면 지울 수 있는데 콘솔은 그 헤더를 기본으로 붙이므로, 그 권한을 가진 관리자 계정이 털리면 보호가 없다. Compliance 모드는 루트 사용자도 보존 기간 안에는 지우거나 기간을 줄이지 못한다.
          </p>
          <p className="leading-7">
            그래서 랜섬웨어 대비 사본은 Compliance 모드로 두고 보존 기간을 침해를 늦게 발견하는 기간보다 길게 잡는다. 다만 되돌릴 수 없는 결정이라 큰 데이터를 실수로 잠그면 그 기간 동안 비용을 낸다. AWS 문서도 Governance로 먼저 시험하는 순서를 권한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">날짜 목록 점검표</h3>
          <p className="leading-7">위의 부품을 한 목록에 모으고, 항목마다 만료일, 바꾸는 장치, 바깥에서 재는 장치, 소유 팀을 함께 적는다.</p>
          <ol>
            <li>공개 인증서: 수명의 2/3 갱신, 배포 훅, 서빙 인증서 probe(경고는 갱신 시점의 남은 일수보다 아래).</li>
            <li>사설 CA 루트와 mTLS 인증서: 루트 만료일을 달력에 올리고 교체를 1~2년 전에 리허설.</li>
            <li>DNS API 토큰과 검증 권한: 갱신 경로의 부품이므로 만료와 권한 범위를 함께 기록.</li>
            <li>도메인과 결제 카드: 장기 등록, 만료일 조회 감시, 레지스트라 연락처는 팀 주소.</li>
            <li>액세스 키와 세션: 마지막 사용 시각, 퇴사자 토큰 폐기, 두 키를 동시에 받는 구조.</li>
            <li>백업: 결과물 크기·시각, 마지막 복원 시험 날짜와 걸린 시간, 다른 계정의 사본.</li>
            <li>정수 키, 윤초 표, OS·런타임 지원 종료일: 9절에서 다룬다.</li>
          </ol>
          <p className="leading-7">
            현장에서 하는 일은 키와 백업까지다. 시간과 번호 칸처럼 더 오래 숨어 있는 시한폭탄과 이 글 숫자의 경계는 아직 남아 있다.
          </p>
        </div>
      </section>
    </>
  );
}
