import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
type Mode="swap"|"pair"|"router"|"flash";
const flows:Record<Mode,{title:string;scenes:{label:string;input:string;calculation:string;result:string}[]}>= {
 swap:{title:"A 100 입력을 잔액 검사까지 추적",scenes:[
 {label:"거래 전",input:"A 1000 / B 1000",calculation:"사용자가 A 100 입력",result:"수수료를 반영한 입력은 99.7개다."},
 {label:"출력 계산",input:"유효 A 1099.7",calculation:"B 출력≈90.661089",result:"입력 100개에 대한 출력은 90.661089개다. 정수 계산에서 출력 수량은 내림한다."},
 {label:"실제 잔액",input:"A 1100 / B 909.338911",calculation:"수수료를 반영한 곱 검사",result:"검사를 통과하면 이 잔액을 새로 저장한다. 실제 A에는 100개가 모두 들어 있다."}]},
 pair:{title:"두 입금 비율이 주는 LP 지분",scenes:[
 {label:"입금 전",input:"A 1000 / B 2000 / LP 100",calculation:"A 100 / B 300 추가",result:"풀과 LP 지분은 비교하기 쉽게 단위를 맞춰 표시했다."},
 {label:"각 비율",input:"A는 10% / B는 15%",calculation:"LP 후보10 / 15",result:"기존 LP 공급량 100에 각각의 입금 비율을 곱한다."},
 {label:"작은 몫",input:"min(10,15)",calculation:"새 LP 10",result:"상대적으로 부족한 A가 발행량을 제한한다. Pair에서 직접 발행하면 초과한 B는 자동으로 돌아오지 않는다."}]},
 router:{title:"사전 견적과 실행 조건",scenes:[
 {label:"견적",input:"A 100 → B 90.661089 예상",calculation:"저장된 잔액로 계산",result:"아직 실행 전이므로 값이 달라질 수 있다."},
 {label:"조건",input:"최저 B / 받을 주소 / 기한",calculation:"사용자가 허용 범위를 정함",result:"별도 예에서 견적이 100이고 1% 하락을 허용하면 99다. 실제로는 받은 견적에 따라 다시 계산한다."},
 {label:"실행",input:"실행 시점의 저장 잔액",calculation:"최저 출력 검사 뒤 전달",result:"다른 거래가 먼저 실행돼 수량이 허용 범위를 벗어나면 거절한다."}]},
 flash:{title:"같은 토큰 100을 먼저 받은 경우",scenes:[
 {label:"먼저 수령",input:"출력 100을 받음",calculation:"수신자의 콜백",result:"같은 호출 안에서 대가를 지급해야 한다."},
 {label:"상환 계산",input:"0.997 × 상환량 ≥100",calculation:"상환량≥100.3009027…",result:"소수 6자리 토큰이면 100.300903 이상으로 올린다."},
 {label:"잔액 확인",input:"실제 받은 상환량",calculation:"조정 곱 검사",result:"100개만 갚으면 수수료 조건이 맞지 않아 해당 호출이 실패한다."}]}
};
export default function ModernV2Viz({mode}:{mode:Mode}){const f=flows[mode],state=useAnimatedScenes(f.scenes.length),s=f.scenes[state.active];return <div id={state.playbackId} data-viz={"v2-"+mode} data-viz-keyboard tabIndex={0} onKeyDown={state.onKeyDown} className="not-prose min-w-0 rounded-lg border border-border p-4 sm:p-6"><p className="mb-5 font-semibold">{f.title}</p><div data-viz-canvas className="h-[26rem] min-w-0 overflow-auto sm:h-[23rem]"><div className="border border-border p-4"><p className="text-xs text-muted-foreground">입력과 현재 상태</p><p className="mt-3 break-words font-semibold">{s.input}</p></div><svg aria-hidden="true" className="mx-auto my-4 h-6 w-8" viewBox="0 0 32 24"><path d="M16 1V22M10 16L16 22L22 16" fill="none" stroke="currentColor" strokeWidth="1"/></svg><div className="border border-primary/40 p-4"><p className="break-words font-semibold">{s.calculation}</p><p className="mt-4 text-sm leading-7" aria-live="polite">{s.result}</p></div></div><AnimatedSceneControls labels={f.scenes.map(x=>x.label)} {...state}/></div>}
