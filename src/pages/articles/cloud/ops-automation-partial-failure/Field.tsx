import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DIAGNOSE_SHORT, LIMITS_SHORT } from "./viz/field.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const CHECK_COMMANDS = `# 1. 지난 실행이 어떻게 끝났나: 대상별 마지막 결과만 모아 세기
python3 summarize.py state.jsonl        # 3절의 상태 파일을 host별 마지막 줄로 묶는 작은 스크립트

# 2. 지금 같은 작업이 돌고 있나
ps -eo pid,etimes,args | grep config-push
systemctl status config-push.service

# 3. 예약은 살아 있나, 마지막 실행은 언제였나
systemctl list-timers config-push.timer
journalctl -u config-push.service --since "-1h"

# 4. 미리 보기: 장비에 쓰지 않고 무엇이 바뀔지만
ansible-playbook site.yml --check --diff --limit srv-037`;

const SUMMARY_OUTPUT = `(예시 출력) 대상별 마지막 결과 요약
unchanged          37
changed            61
failed             2
  srv-052  needs human: PermissionError          ← 영구 오류: 계정 권한을 봄
  srv-088  retries exhausted: TimeoutExpired     ← 일시 오류가 3회 이어짐: 장비와 망을 봄`;

/** 본문 대응: 6(diagnose) → 7(limits) → review(prediction-questions). 숫자는 조립 파일 머리 주석의 공유 숫자. */
export default function Field() {
  return (
    <>
      <section id="diagnose" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 고장을 좁히는 순서: 한 대인가, 여러 대인가, 매번인가</h2>
        <ShortExplainer spec={DIAGNOSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            일괄 작업이 이상할 때는 코드보다 실패의 모양을 먼저 본다. 어느 장비가, 몇 대가, 몇 번째 실행에서 실패했는지가 원인의 절반을 알려 주기 때문이다. 아래 네 묶음의 명령이 그 모양을 읽는 도구다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{CHECK_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{SUMMARY_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            요약의 세 숫자를 더하면 100이어야 한다. 모자라면 기록 없이 사라진 장비가 있다는 뜻이니 그것부터 찾고, 그다음 실패 줄의 이유를 읽는다. 이유를 남기지 않은 상태 파일이 여기서 쓸모없는 까닭이다. 흔한 장면 여섯 가지는 다음 순서로 좁힌다.
          </p>
          <ol>
            <li>
              <strong>시작하자마자 전부 실패한다.</strong> 장비 탓일 수는 없다. 스크립트가 쓰는 계정과 비밀, 관리망, 인증 서버처럼 모두가 함께 쓰는 것을 본다. 먼저 돌린 3대에서 멈췄다면 장치가 제 일을 한 것이다.
            </li>
            <li>
              <strong>돌릴 때마다 같은 장비만 실패한다.</strong> 영구 오류다. 재시도 횟수를 늘리지 말고 그 장비의 권한, 버전, 디스크 여유를 본다. 디스크가 찬 경우는{" "}
              <Link to="/cs/cloud/linux-disk-full-inode-deleted-files#diagnose">디스크가 찼다는 말의 네 계정</Link> 글의 순서를 따른다.
            </li>
            <li>
              <strong>돌릴 때마다 다른 장비가 실패한다.</strong> 일시 오류인데, 대개 동시 실행 수가 공용 장치의 여유를 넘은 것이다. 동시 실행 수를 절반으로 줄여 실패가 사라지는지 본다.
            </li>
            <li>
              <strong>다시 돌릴 때마다 "바뀜"이 나온다.</strong> 멱등이 아닌 단계가 있다. 덧붙이는 명령, 무조건 재시작, 조건 없는 셸 단계를 찾는다. 시각이나 무작위 값이 설정 파일에 들어가도 같은 증상이 난다.
            </li>
            <li>
              <strong>예약 작업이 조용히 안 돈다.</strong> 타이머의 LAST와 서비스 상태를 본다. 앞의 실행이 멈춘 채 살아 있으면 타이머는 새로 켜지 않는다. 가장 흔한 것은 시간 제한 없는 명령이 응답 없는 장비를 기다리는 경우다.
            </li>
            <li>
              <strong>기록과 장비가 다르다.</strong> 4절의 틈이다. 기록을 손으로 고치지 말고 다시 돌려 스크립트가 장비를 읽고 기록을 맞추게 한다. 다시 돌려도 안 맞으면 읽기와 쓰기가 서로 다른 것을 보고 있는지 확인한다.
            </li>
          </ol>
          <p className="leading-7">
            여섯 장면에 되풀이되는 원칙이 있다. 확인은 읽기만 하는 명령으로 먼저 하고, 고칠 때는 한 대에서 해 본 뒤 넓힌다. 원인을 모른 채 전체를 다시 돌려도 안전한 것은 멱등이 확인된 작업뿐이다. 작업 뒤에 서비스가 실제로 괜찮은지는{" "}
            <Link to="/cs/cloud/observability-oncall">관측과 당번</Link> 글의 지표로 확인한다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 이 방법들이 막지 못하는 것</h2>
        <ShortExplainer spec={LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            멱등은 "다시 돌려도 결과가 같다"는 뜻이지 "결과가 옳다"는 뜻이 아니다. 틀린 설정도 100대에 정확히, 몇 번이든 똑같이 넣을 수 있다. 먼저 돌리는 3대 뒤에는 작업이 끝났는지가 아니라 서비스가 살아 있는지를 확인해야 하는 까닭이다. 아래는 환경에 따라 달라지는 지점들이다.
          </p>
        </div>
        <ProgressiveDetail
          title="timeout이 지나면 정말 다 멈출까?"
          preview="직접 띄운 자식 프로세스는 죽지만, 그 자식이 다시 띄운 프로세스는 남을 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              <code>subprocess.run</code>의 시간 제한은 직접 띄운 프로세스를 죽이고 기다린다. 그 프로세스가 띄워 둔 또 다른 프로세스는 살아남아 장비를 계속 만질 수 있는데, 셸을 거쳐 실행할 때 특히 그렇다. 원격 명령도 접속이 끊긴 뒤 장비 쪽 작업이 이어질 수 있으므로, 시간 초과는 "실패"가 아니라 "모름"으로 다루고 4절처럼 다시 읽어 판단한다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="flock은 어디서나 같을까?"
          preview="서버 한 대 안의 잠금이다. 네트워크 파일 시스템 위에서는 동작이 커널 버전과 서버에 따라 달라진다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              <code>flock</code>의 잠금은 그 서버의 커널이 관리한다. 로컬 파일 시스템에서는 믿을 만하지만, NFS 위의 파일에 걸면 커널이 다른 종류의 잠금으로 바꿔 처리하고 서버 쪽 지원에 기대게 된다. 그러니 잠금 파일은 <code>/run/lock</code> 같은 로컬 경로에 두고, 서버 여러 대 사이의 잠금은 다른 수단으로 푼다. 잠금을 못 얻었을 때의 종료 코드는 기본 1이므로 감시가 이를 장애로 오인하지 않게 구분해 둔다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="cron과 timer의 세부는 배포판마다 같을까?"
          preview="cron은 구현이 여럿이고, timer는 정확도 기본값 때문에 정각에서 조금 밀릴 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              cron은 배포판마다 구현이 달라 환경 변수와 출력 처리의 세부가 다르다. 공통으로 조심할 것은 cron이 주는 환경이 로그인 셸보다 훨씬 작다는 점이라, 손으로는 되던 명령이 cron에서 실패하면 PATH부터 본다. systemd timer는 깨어나는 횟수를 줄이려고 기본 1분의 정확도 창 안에서 실행 시각을 조정한다. 초 단위가 중요하면 <code>AccuracySec</code>을 줄인다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="검사 모드의 결과는 그대로 믿어도 될까?"
          preview="검사 모드를 지원하지 않는 단계는 아무것도 보고하지 않고, 앞 단계의 결과에 기대는 단계는 실제와 다르게 나온다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              검사 모드에서는 도구가 장비를 바꾸지 않아서, "앞 단계가 만든 파일을 뒤 단계가 읽는" 흐름은 실제 실행과 다른 결과를 낸다. 셸 명령 단계는 기본으로 건너뛰기 때문에, 미리 보기는 바뀔 범위를 가늠하는 도구이지 성공의 증명이 아니다. 프로세스 목록을 다른 사용자에게 가리는 <code>hidepid</code> 마운트 옵션은 어떨까? 켜면 7절의 첫째 길이 좁아지는데, 기본값은 꺼짐.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            작업자 풀에도 한계가 있다. 6절의 스레드 풀은 기다리는 시간이 대부분인 원격 작업에 맞지만, 실패 한도를 넘는 순간 이미 돌던 작업까지 끊지는 못한다. 동시 실행 수를 "한꺼번에 잘못돼도 되는 수"로 잡아야 하는 까닭이다. 이 스크립트가 다루는 서버를 처음 올리는 과정은{" "}
            <Link to="/cs/cloud/server-bringup-raid-lvm">서버 입고부터 OS까지</Link> 글에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 스스로 답해 보기</h2>
        <div className={PROSE}>
          <p className="leading-7">답을 보기 전에 먼저 예측해 보자. 숫자는 모두 이 글의 예시 값이다.</p>
          <ol>
            <li>
              장비 목록의 값이 <code>x; rm -rf ~</code>일 때, 인자를 리스트로 넘긴 <code>ping</code>은 무엇을 받고 어떻게 끝날까? (답: 2절)
            </li>
            <li>
              재실행의 합계는 변경 없음 37, 바꿈 61, 실패 2였다. 첫 실행이 기록한 것은 36대인데 왜 37일까? (답: 3절, 4절)
            </li>
            <li>
              비밀번호 교체가 "장비에 적용"과 "승격" 사이에서 죽었다. 다시 부른 함수는 새 비밀을 또 만들까? (답: 5절)
            </li>
            <li>
              한 대 30초인 작업을 10대씩 돌리면 100대에 약 5분이 걸린다. 동시 실행 수를 100으로 올리면 무엇이 먼저 문제가 될까? (답: 6절)
            </li>
            <li>
              5분마다 도는 작업이 7분 걸렸다. cron에 <code>flock -n</code>을 건 경우와 systemd timer인 경우, 5분 시각에 각각 무슨 일이 생길까? (답: 9절)
            </li>
            <li>
              방금 적용한 구성을 다시 돌렸더니 바뀜이 3대 나왔다. 가능한 원인 두 가지는 무엇일까? (답: 10절)
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
