import Opening from "./ops-automation-partial-failure/Opening";
import Batch from "./ops-automation-partial-failure/Batch";
import Secrets from "./ops-automation-partial-failure/Secrets";
import Field from "./ops-automation-partial-failure/Field";

/**
 * 운영 자동화의 부분 실패: 100대 중 37번째에서 멈췄을 때
 *
 * 쇼츠형 설명(ShortExplainer) 글. 절마다 짧은 장면 묶음 하나를 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./ops-automation-partial-failure/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 지도 카드: src/content/netops-map/cards-automation.ts (batch-partial-failure, concurrency-limit, config-tool-idempotent,
 *           secret-leak, shell-true, secrets-vs-random, cron-timer-lock)
 * 근거: Python subprocess·secrets·random·concurrent.futures 문서, proc_pid_cmdline(5), systemd.timer(5), flock(1)·flock(2),
 *       crontab(5), Ansible check 모드·실행 전략 문서.
 * 공유 숫자: 장비 100대에 설정 파일 배포. 첫 실행은 36대를 기록한 뒤 37번째 장비를 바꾸고 기록 전에 죽음.
 *           재실행 결과(가정): 변경 없음 37대, 바꿈 61대(그중 3대는 재시도로 성공), 사람에게 2대 = 100대.
 *           재시도 3회·대기 2초·4초·8초(가정). 한 대 30초(가정) → 1대씩 50분, 10대씩 약 5분. 먼저 3대, 실패 5대 초과면 멈춤(가정).
 *           예약 실행: 5분마다, 한 번이 7분 걸림(가정) → 2분 겹침. 토큰: 32바이트 = 256비트, 약 43자.
 *           구성 관리 도구 재실행: 바뀜 3 · 그대로 97(가정).
 */
export default function OpsAutomationPartialFailureArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Batch />
      <Secrets />
      <Field />
    </div>
  );
}
