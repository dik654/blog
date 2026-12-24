import Opening from "./qkd-distance-nodes-and-device-attacks/Opening";
import Distance from "./qkd-distance-nodes-and-device-attacks/Distance";
import Nodes from "./qkd-distance-nodes-and-device-attacks/Nodes";
import Devices from "./qkd-distance-nodes-and-device-attacks/Devices";

/**
 * QKD의 거리, 신뢰 노드, 장치 공격 (crypto / post-quantum, 기존 quantum-key-distribution 글 뒤)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./qkd-distance-nodes-and-device-attacks/viz/{distance,nodes,blinding}.shorts.ts
 *   (spec id qkd-distance-rate, qkd-trusted-node-chain, qkd-detector-blinding, 감사: node scripts/audit-short-explainer.mjs)
 * 선행: crypto/quantum-key-distribution(BB84 흐름), quantum/entanglement-no-cloning-teleportation(Q2, 병합 전이라 '대기').
 * 근거(2026-12-24에 직접 열어 확인): Pirandola 외 arXiv 1510.08863(본문 PDF), twin-field arXiv 2303.15795(초록), 위성 arXiv 1707.00542·2408.10994(초록),
 *   검출기 공격 arXiv 1008.4593(초록), 영국 국가사이버보안센터 양자 네트워킹 백서, 독일 연방정보보안청 입장문 안내 페이지, 중국과학원 보도자료.
 * 공유 숫자(모두 설명용 가정, 실측 아님. 논문 보고값은 본문에 "저자 평가"로 표시):
 *   - 펄스율 10억/초, 광섬유 손실 0.2 dB/km. 100 km = 20 dB = 1% → 1,000만 개/초, 200 km = 40 dB = 10⁻⁴ → 10만 개/초, 500 km = 100 dB = 10⁻¹⁰.
 *   - 상한 −log₂(1−η) ≈ 1.44η. 200 km: 1.44×10⁻⁴ × 10⁹ = 144,000 비트/초. 400 km(η=10⁻⁸): 14.4 비트/초. 10 Gbit/s ÷ 144 kbit/s ≈ 69,000.
 *   - twin-field 1,002 km, 펄스당 9.53×10⁻¹²(논문 초록): ×10⁹ = 0.00953 비트/초, 256 ÷ 0.00953 ≈ 26,900초 ≈ 7.5시간.
 *     직결 상한 η = 10^(−20.04) ≈ 9.1×10⁻²¹, 1.44η ≈ 1.3×10⁻²⁰, 비율 ≈ 7×10⁸. √η ≈ 9.5×10⁻¹¹, 실측은 그 약 1/10.
 *   - 위성: 1,200 km 광섬유 240 dB = 10⁻²⁴, ×10²⁰(최대) = 10⁻⁴.
 *   - 신뢰 노드 8비트 예: K=10110010, K1=01101100, K2=11010110, K⊕K1=11011110, K⊕K2=01100100.
 *   - 검출기 공격 8회차 표: 클릭 5회(1,2,4,5,7), 기저 비교 뒤 남음 1,5,7(3비트, 오류 0).
 *   - 256비트 키를 1분마다 갈면 256÷60 ≈ 4.3 비트/초.
 */
export default function QkdDistanceNodesAndDeviceAttacksArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Distance />
      <Nodes />
      <Devices />
    </div>
  );
}
