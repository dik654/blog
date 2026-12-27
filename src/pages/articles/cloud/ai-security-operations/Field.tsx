import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import { SECOPS_SOURCE_SHORT, SECOPS_OPS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_RECORD = `# 판정 기록 (예시 출력) — 세 갈래, 조회 상태를 함께 남김
alert       web-admin-path-probe   src=203.0.113.7
lookup      service_log    result=0      collection=STOPPED(로드밸런서 로그, 22분째)
lookup      ti_reputation  result=0      collection=OK
lookup      asset_by_ip    result=ERROR  reason=timeout
verdict     model=오탐 의견   cited=[service_log=0]
rebuttal    "service_log가 비어 있는 이유를 확인하지 않음"
check       cited service_log → collection=STOPPED → 근거로 쓸 수 없음
outcome     보류 → 담당자 안내 (확인 범위: 평판 조회만 유효)`;

const FAULT_RECORD = `# 판정 기록 (예시 출력) — 두 갈래, 조회 상태를 남기지 않음
alert       web-admin-path-probe   src=203.0.113.7
lookup      service_log    result=0
lookup      ti_reputation  result=0
lookup      asset_by_ip    result=0
verdict     model=오탐 "주변 활동 없음, 요청이 서비스에 닿지 않음"
outcome     자동 종결 (다음 날 보고서 950건 중 1건)`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(1,000건, 보류 40건, 공격 알림 1건)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 실험, 공식 문서, 국내 규제가 실제로 말하는 것</h2>
        <ShortExplainer spec={SECOPS_SOURCE_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 판단이 기대는 근거는 셋이다. 공개 실험, 프로토콜과 보안 가이드의 공식 문서, 국내 금융권 규제다. 운영 사례는 2025~2026년 토스 보안 컨퍼런스 GUARDIANS의 공개 발표 영상에서 왔고, 숫자는 발표자가 말한 그대로라 측정 방법은 대부분 공개되지 않았다.
          </p>
        </div>

        <div id="source-triage-preprint" className="scroll-mt-20">
          <CitationBlock source="arXiv 2610.10608 · From Investigation Failures to Reliable SOC Agents (2026-10, 프리프린트)" citeKey={1} href="https://arxiv.org/html/2610.10608v1">
            빈 결과는 그 검색이 아무것도 못 찾았다는 뜻일 뿐이다. (번역 요약)
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              실제 SIEM에서 근거를 직접 검색하게 하자 다섯 방식 모두 공격 관련 알림의 40.4% 이상을 놓쳤고, 검색을 더 시켜도 0건이면 닫는 패턴은 믿을 만하게 고쳐지지 않았다. 1절과 4절의 숫자가 여기서 나왔다.
            </p>
            <p className="leading-7">
              다만 4일짜리 시나리오 하나에서 나온 프리프린트의 결과다. 저자들은 작은 모델(Qwen3.5 9B)로도 비슷한 점수가 나왔다고 보고했지만, 우리 환경의 미탐률로 옮겨 읽지는 않는다.
            </p>
          </div>
        </div>

        <div id="source-phishing-rct" className="mt-8 scroll-mt-20">
          <CitationBlock source="arXiv 2511.13860 · Randomized Controlled Trials for Phishing Triage Agent (Microsoft)" citeKey={2} href="https://arxiv.org/html/2511.13860v1">
            생산성 향상의 대부분은 정상 판정을 사람이 다시 보지 않는 큐 설계(resolve-benign)에서 나왔다. (번역 요약)
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              6절의 46%와 17%도 같은 실험에서 나왔다. 빨라진 이유와 놓친 이유가 같은 자리에 있다는 점이 핵심이어서, 정상 판정을 다시 보지 않기로 한 순간 시간을 벌고, 그 판정이 틀렸을 때 사람도 덜 의심한다.
            </p>
          </div>
        </div>

        <div id="source-nondeterminism" className="mt-8 scroll-mt-20">
          <CitationBlock source="Thinking Machines Lab · Defeating Nondeterminism in LLM Inference" citeKey={3} href="https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/">
            temperature 0에서 같은 프롬프트를 1,000번 생성하자 서로 다른 완성문이 80개 나왔다. (번역 요약)
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              실험 모델은 Qwen3-235B였다. 서버 부하에 따라 한 번에 묶어 계산하는 요청 수가 바뀌고, 커널이 그 묶음 크기에 따라 미세하게 다른 결과를 내기 때문이다. 묶음 크기와 무관한 커널을 켜자 1,000개가 모두 같았다.
            </p>
            <p className="leading-7">
              그러니 temperature를 낮췄다고 같은 알림에 같은 판정이 나온다고 가정하지 않는다. 4절에서 마지막 대조를 모델이 아니라 코드에 맡긴 이유가 여기 있다.
            </p>
          </div>
        </div>

        <div id="source-mcp-token" className="mt-8 scroll-mt-20">
          <CitationBlock source="Model Context Protocol · Security Best Practices (2026-07-28판)" citeKey={4} href="https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices">
            MCP 서버는 자기에게 명시적으로 발급되지 않은 토큰을 받아서는 안 된다(MUST NOT). (번역 요약)
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              받은 토큰을 하위 API에 그대로 넘기는 token passthrough를 금지하는 이유로 문서는 셋을 든다. 대리인이 남의 권한으로 움직이는 confused deputy, 감사 추적의 단절, 보안 통제 우회다.
            </p>
            <p className="leading-7">
              OWASP LLM06:2025(Excessive Agency)도 같은 쪽이다. 허용 여부를 모델에게 판단시키지 말고 하위 시스템에서 인가하라고 하며, SELECT만 필요한 확장에 UPDATE와 DELETE 권한이 있는 계정을 위험 예로 든다. 8절의 MCP 등록 제한은 이 원칙을 옮긴 것이다.
            </p>
          </div>
        </div>

        <div id="source-fsc-guideline" className="mt-8 scroll-mt-20">
          <CitationBlock source="금융위원회 보도자료 · 금융분야 인공지능 가이드라인 개정 (2026-06-18, 2026-06-22 시행)" citeKey={5} href="https://www.fsc.go.kr/no010101/87142">
            <q>최종 의사결정과 책임은 임직원</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              개정 가이드라인의 7대 원칙 가운데 인적 개입 원칙이다. 금융감독원의 AI 위험관리 프레임워크와 금융보안원의 「금융분야 인공지능 보안 안내서」도 함께 배포됐다. 국내 금융권에서 보류와 사람의 최종 승인은 운영 취향이 아니라 규제의 요구와도 맞물린다.
            </p>
            <p className="leading-7">
              내부망에서 생성형 AI를 쓰는 길은 망분리 예외다. 금융위원회는 2024년 8월 13일 로드맵에서 이를 혁신금융서비스로 허용하되 보안 대책을 부가조건으로 붙이고 금감원과 금보원이 점검하게 했다. 2024년 12월 첫 지정은 신청 74개사 141건 가운데 9개사 10건이었다.
            </p>
            <p className="leading-7">
              모델 교체에도 절차가 있다. 2026년 4월 15일 보도에 따르면 모델을 바꿀 때 서면 확인으로 간소화하고, 금보원이 변경을 경미, 보통, 상당의 3단계로 나눈다. 그때까지 169건이 지정되고 45건이 출시됐다. 새 open-weight 모델을 바로 갈아 끼울 수 없는 이유다.
            </p>
            <p className="leading-7">
              공급망 쪽에서는 금융보안원이 2026년 2월 6일부터 SBOM으로 금융권 소프트웨어 공급망 현황을 파악하는 플랫폼을 운영하기 시작했다. 8절의 패키지 방화벽이 회사 안에서 하는 일을 업권 단위로 모으는 셈이다.
            </p>
          </div>
        </div>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            원문을 겹쳐 보면 경계가 드러난다. 0건을 닫지 말 것, 자기 검토로는 부족하다는 것, temperature로는 재현되지 않는다는 것은 실험의 몫이고, 토큰을 넘기지 말 것과 최종 책임은 사람에게 있다는 것은 문서와 규제의 몫이다. 보류 비율, 표본 크기, 쿨다운 기간은 운영자가 정한다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 자동 종결, 패키지 반입, 도구 권한을 켜는 순서</h2>
        <ShortExplainer spec={SECOPS_OPS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            운영자가 스스로 정하는 숫자는 켜는 순서와 감시 설정으로만 지켜진다. 발표 팀들이 실제로 쓴 순서를 이유와 함께 보자.
          </p>

          <h3 className="mt-8 text-xl font-semibold">자동 종결은 답글만 다는 기간부터</h3>
          <p className="leading-7">
            한 팀은 봇을 처음에 알림 스레드에 판정 답글만 다는 단계로 돌렸다. 그동안 봇과 사람의 판정을 비교했고, 일치를 확인한 뒤에야 오탐 판정만 자동 종결로 넘겼다(발표). 운영 데이터로 확인하기 전에는 어느 판정을 믿을지 모르기 때문이다.
          </p>
          <p className="leading-7">
            왜 오탐 판정부터였는지는 발표에서 직접 말하지 않았다. 양이 가장 많아 비교 표본이 빨리 쌓이고 담당자 시간을 가장 많이 돌려받는 자리라서로 읽힌다(해석). 반면 변경성 API나 크리티컬한 건은 되돌릴 수 없어 처음부터 즉시 확인으로 보냈다(발표).
          </p>
          <p className="leading-7">
            일치율에는 함정이 있다. 다른 팀은 일주일 동안 침해 탐지 1,000건 이상을 관제요원 판정과 비교해 약 98.7%가 일치했는데, 어긋난 13건을 다시 보니 8건은 에이전트가 맞았다(발표). 일치율은 사람 판정이 정답이라는 가정 위의 숫자다.
          </p>
          <p className="leading-7">
            상용 제품의 기본값도 참고할 만하다. Google SecOps의 분류·조사 에이전트는 상관관계를 맺을 이벤트가 아직 도착하는 중일 수 있어, 알림이 생기고 기본 5분 뒤에 자동 조사를 시작하며 최대 20분까지 늦출 수 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">봇이 조용히 멈추는 것은 따로 감시한다</h3>
          <p className="leading-7">
            자동화가 멈추면 알림이 아니라 조용함으로 나타난다. 그래서 한 팀은 원래 알림에 봇의 답글이 없으면 멈춘 신호로 보고, 대시보드 갱신이 10분 멈추면 알림과 화면 배너를 띄웠다(발표). 담당자는 화면이 최신으로 갱신된 것까지 봐야 점검을 끝낸다.
          </p>
          <p className="leading-7">
            상용 제품에도 같은 구멍이 있다. Google SecOps 분류 에이전트의 할당량은 시간당 자동 조사 100건인데, 닿으면 그 시간의 알림을 큐에 쌓지 않고 건너뛴다. 알림이 몰리는 시간대에 조사가 조용히 빠지는 셈이니 건너뛴 건수를 따로 세어 둔다.
          </p>
          <p className="leading-7">
            메신저 알림은 상태가 바뀐 순간에만 보냈다. 발표자의 말로는 "사실 어려웠던 건 알리는 일이 아니라 알리지 않는 일이었습니다"(발표). 채널이 조용해야 알림이 신호가 된다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">판정 지침, 늘리다 멈추고 덜어 내기</h3>
          <p className="leading-7">
            틀린 판정을 고칠 때마다 지침을 더하던 팀은 IDS 분석 지침이 470줄 가까이 되자 정답률이 더 오르지 않았다. "PDF 업로드는 무조건 소명"과 "특정 도메인은 허용"처럼 서로 부딪히는 문장도 생겼다(발표).
          </p>
          <p className="leading-7">
            그래서 분석 순서를 하나하나 적은 지시를 통째로 지우고, 꼭 필요한 데이터는 서버가 미리 모아 주고, 무엇을 더 조회할지는 모델에게 맡겼다. 2주 전 약 29건이던 틀린 판정이 8건으로, 토큰은 약 29%, 분석 시간은 35% 줄었다고 했다(발표).
          </p>
          <p className="leading-7">
            반대 경험도 있다. 내부 모델만 쓰는 다른 팀은 여러 일을 한꺼번에 주기보다 작은 일 하나만 맡기고 시스템 프롬프트를 역할, 입력, 판단 기준, 예시, 형식으로 굳혔을 때 환각이 줄었다고 했다(발표). 모델 능력에 따라 덜어 내기와 쪼개기가 둘 다 맞을 수 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">새 패키지 버전은 3일이 지나야 들인다</h3>
          <p className="leading-7">
            한 팀의 패키지 방화벽은 버전 목록을 요청받으면 공개된 지 3일이 안 된 버전을 빼고 응답한다. 클라이언트는 남은 목록에서 고르므로 설치가 실패하지 않고 이전 버전으로 내려간다. 대시보드는 요청을 허용, 다운그레이드, 차단으로 나눠 보여 준다(발표).
          </p>
          <p className="leading-7">
            이유는 운영 피로였다. 공급망 사고가 터질 때마다 회사 안에서 그 패키지를 쓰는지 손으로 조사하던 일을 근본적으로 줄이려 했다(발표). 3일을 고른 이유는 발표에서 말하지 않았다.
          </p>
          <p className="leading-7">
            기간의 근거는 공개 자료에 있다. 한 오픈소스 보안 엔지니어가 정리한 공격 창(악성 버전이 공개돼 있던 시간) 10건 가운데 8건이 1주 미만이었고, 7일 쿨다운이면 대부분을, 14일이면 xz를 뺀 전부를 막는다고 했다. GitHub Dependabot은 2026년 7월 14일부터 버전 업데이트에 기본 3일 쿨다운을 적용한다.
          </p>
          <p className="leading-7">
            쿨다운에는 대가가 있다. 3일 미만을 일괄로 막자 취약점을 고친 최신 버전까지 막혀, 팀은 패키지명·버전·사유를 적는 예외 목록을 만들었다. 모델이 악성으로 판정하면 캐시에 올라 영구 차단되므로 오탐을 캐시에서 지우는 기능도 따로 만들었다(발표).
          </p>
          <p className="leading-7">
            도구마다 이 충돌을 푸는 방식이 다르다. Dependabot은 보안 업데이트 PR을 쿨다운 없이 바로 열지만, npm CLI 11.x의 minimumReleaseAge에는 예외 기능이 없어 긴급 패치를 예외로 두자는 이슈가 열려 있다. 도구에 예외가 없으면 운영자가 따로 풀어야 한다.
          </p>
          <p className="leading-7">
            반대 의견도 있다. 앞의 쿨다운 정리 글을 둘러싼 Hacker News 토론에는 회사가 이 정책을 강제하면 급한 패치마다 예외를 요청해야 한다는 댓글이 달렸고, 쿨다운은 책임질 수 없는 자동 업데이트에 거는 것이지 엔지니어의 수동 판단에 거는 것이 아니라는 정리도 나왔다(경험담).
          </p>

          <h3 className="mt-8 text-xl font-semibold">MCP의 등록과 사용 승인, 그리고 서비스 쪽 인가</h3>
          <p className="leading-7">
            AI 봇이 도구를 부를 때 가장 먼저 볼 것은 누구의 권한으로 실행되느냐다. 사용자 조회 도구가 관리자 계정으로 돌면 요청한 사람 A에게 권한이 없는 고객 정보도 조회된다. 안전한 설계는 도구 안에서 A의 권한을 다시 확인하고 없으면 거절한다(발표).
          </p>
          <p className="leading-7">
            발표 팀은 MCP가 연결할 때만 인증하고 도구 실행 때 인가가 빠지는 경우가 많았다고 했다(발표). 그래서 역할을 나눈다. Gateway는 누구인지를 확인하고, 실제로 일을 하는 서비스가 이 사람이 이 일을 해도 되는지를 확인한다.
          </p>
          <p className="leading-7">
            같은 팀은 검토받지 않은 도구가 실행되지 않게 MCP 서버의 등록과 사용 승인을 따로 검토한다. 등록 때 보안팀이 실행 코드의 권한을 자동 검사하고, 개인정보를 다루면 개인정보보호팀이 목적을 본다. 중요정보 테이블은 읽기 전용으로만 잇고 생성·수정·삭제가 있으면 등록을 막는다(발표).
          </p>
          <p className="leading-7">
            도구 설명은 참고만 한다. 평가 중 설명과 주석이 실제 구현과 다른 경우가 대다수였다고 해서, 요청이 실제로 도착하는 백엔드 코드의 인증과 인가를 직접 확인했다(발표).
          </p>
          <p className="leading-7">
            공개 사례도 있다. 공개 이슈에 심긴 지시를 읽은 에이전트가 비공개 저장소 정보를 공개 PR로 흘린 일이 있었고, 분석 기관은 도구 호출을 항상 허용으로 둔 정책을 원인으로 지목했다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">판정 기록은 조회 상태와 함께</h3>
          <p className="leading-7">
            6절의 공격 알림이 두 체계에서 남긴 판정 기록을 나란히 보자. 앞쪽이 세 갈래, 뒤쪽이 두 갈래다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_RECORD}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_RECORD}</code>
          </pre>
          <p className="leading-7">
            두 기록을 가르는 것은 조회 결과마다 붙은 수집 상태 한 칸이다. 그 칸이 없으면 끊긴 0건과 실패한 조회가 모두 0으로 적혀, 판정 모델도 대조 코드도 차이를 볼 방법이 없다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            뒤쪽 기록이 실제 사고로 이어졌다고 가정하고, 증상에서 재발 방지까지 한 줄씩 적어 보자(가정).
          </p>
          <ol>
            <li>증상: 일주일 뒤 같은 IP의 침입이 다른 탐지에 걸렸고, 첫 알림이 자동 종결 보고서에 들어 있었다.</li>
            <li>원인: 로드밸런서 로그 수집이 끊긴 동안의 0건 검색을 판정 모델이 요청이 닿지 않았다는 근거로 썼다.</li>
            <li>격리: 수집이 끊겼던 구간에 자동 종결된 알림을 모두 뽑아 보류로 되돌리고 사람이 다시 봤다.</li>
            <li>복구: 수집을 되살린 뒤 같은 질의를 다시 던져 그 구간의 실제 요청을 확인하고 대응했다.</li>
            <li>재발 방지: 조회 결과에 수집 상태를 붙이고, 끊긴 0건이 근거로 쓰이면 대조 코드가 보류로 돌리게 했다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">자동 종결을 켜기 전 점검표</h3>
          <ol>
            <li>판정 결과에 보류가 정식으로 있고, 보류를 받을 담당자와 하루 처리 시간이 정해져 있는가?</li>
            <li>조회 결과마다 0건, 수집 끊김, 조회 실패, 권한 오류가 따로 기록되는가?</li>
            <li>답글만 다는 기간에 사람 판정과 비교했고, 어긋난 건을 다시 봐서 누가 맞았는지 셌는가?</li>
            <li>되돌릴 수 없는 조치나 변경성 요청은 자동 종결 대상에서 빠져 있는가?</li>
            <li>봇 답글 누락, 화면 갱신 정지, 할당량 초과로 건너뛴 건수를 감시하는가?</li>
            <li>자동 종결분의 표본 재검 주기와 크기, 재검자에게 AI 판정을 보일지가 정해져 있는가?</li>
          </ol>
          <p className="leading-7">
            켜는 순서와 감시는 여기까지다. 이 장치들로도 남는 흔들림과 이 글의 숫자가 답하지 못하는 경계를 볼 곳은 다음 절이다. 에이전트의 바깥 통신을 허용 목록으로 묶는 방법은{" "}
            <Link to="/cs/ai/sandbox-deployment-controls#egress">샌드박스 배포 통제</Link>가 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
