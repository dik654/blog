import Opening from "./software-l4-balancer-internals/Opening";
import Table from "./software-l4-balancer-internals/Table";
import Limits from "./software-l4-balancer-internals/Limits";

/**
 * 소프트웨어 L4 분산기의 속: 분산기를 여러 대로 늘릴 때 같은 연결을 같은 서버로 보내는 법
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./software-l4-balancer-internals/viz/internals.shorts.ts (spec id software-l4-balancer-internals, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-24에 열어 확인): Maglev 논문(Google, NSDI)의 PDF 본문, Katran README, Cilium 문서의 BPF 프로그램 종류(XDP), Linux 커널 AF_XDP 문서.
 * 공유 숫자(모두 설명용 가정, 서버 이름과 주소는 문서용):
 *   - VIP 203.0.113.20:443, 서버 A·B·C. 라우터가 해시를 분산기 수로 나눈 나머지로 고른다고 가정하면 해시 0~11에서 분산기 3대→4대일 때 3개 유지, 9개(75퍼센트) 이동.
 *   - 일관 해시 표 크기 M=7(소수), 서버 (offset, skip): A (3,4), B (0,2), C (3,1)은 Maglev 논문의 작은 예와 같은 값이다.
 *     선호 순서: A [3,0,4,1,5,2,6], B [0,2,4,6,1,3,5], C [3,4,5,6,0,1,2]. 채운 표: 칸 0~6 = B,A,B,A,C,C,A (A 3칸, B 2칸, C 2칸).
 *     서버 B를 뺀 표: A,A,A,A,C,C,C (A 4칸, C 3칸). 바뀐 칸은 0·2·6, 그 가운데 6번은 B와 무관한 칸(A→C)이다. 논문도 같은 모양을 서술한다.
 *   - 연결의 5-튜플 해시를 M으로 나눈 나머지가 칸 번호: 해시 11 → 칸 4(C 그대로), 해시 13 → 칸 6(A→C), 해시 9 → 칸 2(B→A).
 *   - 선로 속도 계산: IP 패킷 100바이트 + 이더넷 38바이트(머리 14, 검사 4, 앞머리 8, 간격 12) = 138바이트 = 1,104비트, 10Gbps ÷ 1,104 ≈ 9.06Mpps. 1,500바이트면 1,538바이트 = 12,304비트 → 약 813Kpps. 논문이 쓴 값과 같다.
 * 논문이 보고한 값(저자 평가): 분산기 한 대가 10Gbps 링크를 작은 패킷으로 채움, 커널 스택을 쓰면 커널 우회의 30퍼센트 미만,
 *   서버 1,000대·표 65,537칸에서 Karger와 Rendezvous는 29.7·49.5퍼센트 과잉 확보가 필요하고 표 655,373칸에서 10.3·12.3퍼센트, Maglev 해시는 거의 완전히 고름.
 */
export default function SoftwareL4BalancerInternalsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Table />
      <Limits />
    </div>
  );
}
