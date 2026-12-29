import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_15 } from "./viz/sectionHeads.shorts";
import ModernAaveViz from "./viz/ModernAaveViz";
export default function EfficiencyMode(){return <div className="space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="efficiency-mode" data-teach-level="7"><h2>14. 자산 조합에 따라 허용 비율과 차입 범위가 달라진다</h2>
      <ModernAaveViz mode="risk"/>
      <p>앞의 LTV 75%와 청산 비율 80%는 가정한 값이다. E-Mode에서는 가격이 비슷하게 움직인다고 보는 자산 묶음에 별도 LTV와 청산 비율, 보상을 적용할 수 있다. 같은 범주의 담보와 차입만 허용하는지, 어떤 자산이 그 범주에 드는지 실제 설정을 확인한다.</p><p>허용 비율이 높아도 두 자산의 가격 관계가 영원히 유지되지는 않는다. 한쪽이 목표 가격에서 벗어나거나 가격 정보가 늦게 들어오면 기대한 상관관계가 깨질 수 있다. 범주를 바꾸기 직전과 직후에도 같은 계정을 다시 계산해야 한다.</p><p>격리 모드(Isolation)는 특정 담보에서 생길 위험을 제한하기 위해 빌릴 수 있는 자산과 총부채 한도를 좁힌다. C가 이 담보를 선택했다면 일반 LTV 조건만으로 7000을 빌릴 수 있는지 알 수 없다. 차입을 허용한 자산인지, 부채 상한을 넘는지, 다른 담보와 함께 쓸 수 있는지 확인한다. 정확한 조건은 버전과 네트워크 설정에 따라 달라진다.</p></section>
<section id="aave-v3-release-gate" data-teach-level="7"><h2>15. 가격과 계수, 설정을 맞춰 결과를 대조한다</h2>
      <ShortExplainer spec={SECTION_15} />
      <p>구현을 바꾸거나 서비스를 연결할 때는 체인 ID와 Pool 대리 주소, 실제 구현, 자산별 장부와 가격 출처, 소수 자릿수와 이자 계수, 시각을 기록한다. 이율의 구간 설정과 LTV, 청산 비율과 보상, 수수료, 공급 및 차입 상한과 모드도 같은 시점으로 맞춰야 한다.</p><p>정상 공급과 출금, 차입과 상환 외에 부채 0, 사용률 0·80%·90%, 오랜 갱신 지연도 살펴본다. HF가 1과 0.95를 오가는 경우, 담보 부족과 일부 또는 전액 청산 후보, 범주 밖 차입이나 부채 상한 초과도 비교 대상이다. 오래된 가격과 허용할 수 없는 가격을 어느 가격 공급자와 검사 단계에서 거절하는지도 확인한다.</p><p>같은 사례의 잔액과 계수, 이율과 HF를 대조하고 이벤트와 실패 사유까지 맞춘 뒤 처리 비용을 비교한다. 권한에 따른 변경 절차와 저장 형식의 호환성을 확인하고 복구 계획을 세워야 한다. 구현 주소만 바꿔 완료한 청산을 취소할 수는 없다. 여기서는 원문과 산술을 대조했다. 실제 Pool에서 이 시험 전체를 실행한 기록은 아니다.</p><ul className="list-disc space-y-3 pl-6"><li>담보가 10000달러면 공급자들이 10000달러를 즉시 인출할 수 있을까? (5절)</li><li>공급 계수가 1.05일 때 1050을 그대로 저장 단위에 더하면 얼마로 표시될까? (8절)</li><li>C의 HF가 0.914여도 언제나 부채의 50%까지만 청산할 수 있을까? (13절)</li></ul></section>
</div>}
