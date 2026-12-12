import Opening from "./iac-cloud-cost/Opening";
import Mechanism from "./iac-cloud-cost/Mechanism";
import Field from "./iac-cloud-cost/Field";
import Limits from "./iac-cloud-cost/Limits";

/**
 * 클라우드를 코드로 굴릴 때의 두 장부: 도구의 state와 클라우드의 청구서
 *
 * 근거: docs/devops-operations-research-2026-12-11/03-iac-cloud-cost.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [S..]과 "확인 결과" 절, 5·6차 보강)
 * 공유 숫자: 서울 리전, NAT 게이트웨이 3개(가정), 매달 10TB = 10,240GB(가정), 730시간/월.
 *           같은 리전 S3 백업: 처리 $604.16 + 시간 $129.21 = $733.37, 게이트웨이 엔드포인트 뒤 $129.21.
 *           버지니아 같은 구성 $460.80 + $98.55 = $559.35.
 *           인터넷 송신: 서울 $2,011.01(송신 $1,277.64), 버지니아 $1,471.95,
 *           네이버클라우드 공공 리전 614,400 + 122,640 + 870,400 = 1,607,440원(VAT 별도), 환율 1,400원(가정) → 서울 약 281만 5천 원, 같아지는 환율 약 799원.
 *           예산 알림 하루 최대 3번·8~12시간, 노출 키 5분, 포트 개방 9분, 장부 사고 복구 24시간·비용 약 10%.
 */
export default function IacCloudCostArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
