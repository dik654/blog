import Opening from "./expiry-certs-secrets-backup/Opening";
import Mechanism from "./expiry-certs-secrets-backup/Mechanism";
import Field from "./expiry-certs-secrets-backup/Field";
import Limits from "./expiry-certs-secrets-backup/Limits";

/**
 * 날짜가 되면 터지는 것: 인증서·도메인·백업의 시한폭탄
 *
 * 근거: docs/devops-operations-research-2026-12-11/05-time-bombs-certs-secrets-backup.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록과 "확인 결과" 절, 00-index.md 4절 정정표)
 * 공유 숫자: 수명 47일 인증서(2029-03-15부터 공개 TLS 상한)와 60일마다 도는 고정 주기 갱신(가정)
 *           → 47일째 만료, 60일째 갱신 시도, 13일 동안 만료 상태.
 *           90일 인증서 + 60일 고정 주기 → 30일 여유. 수명의 2/3 지점 갱신 → 31일째, 여유 16일.
 *           30일 경고선이면 발급 17일 뒤부터 경고. 경고 14일·긴급 7일(가정) → 33일째 경고, 40일째 긴급.
 *           도메인 검증 재사용 10일 → 31일째 갱신은 검증을 다시 통과해야 함.
 *           31일째 파일만 갱신·다시 읽기 누락 → 서빙 인증서 남은 16일, 33일째 14일로 경고 → 다시 읽은 뒤 45일.
 */
export default function ExpiryCertsSecretsBackupArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
