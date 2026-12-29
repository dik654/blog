import type { CodeRef } from "@/components/code/types";
import arithmetic from "./codebase/execution-specs/src/ethereum/forks/shanghai/vm/instructions/arithmetic.py?raw";
import interpreter from "./codebase/execution-specs/src/ethereum/forks/shanghai/vm/interpreter.py?raw";
export const teachCodeRefs: Record<string, CodeRef> = {
 add: {path:"execution-specs/src/ethereum/forks/shanghai/vm/instructions/arithmetic.py",lang:"python",code:arithmetic,highlight:[35,48],desc:"87aba1a · Shanghai add. 위의 두 값을 꺼내 비용을 차감하고 256비트 합을 다시 넣는다.",annotations:[{lines:[36,43],color:"sky",note:"사례의 [2,3]에서 x=3, y=2를 꺼낸다. 14 가스에서 ADD 비용 3을 차감하고 결과 5를 만든다."},{lines:[45,48],color:"emerald",note:"스택은 [5], pc는 4에서 5가 된다. 이 명령은 계정 저장소에 5를 쓰지 않는다."}]},
 init: {path:"execution-specs/src/ethereum/forks/shanghai/vm/interpreter.py",lang:"python",code:interpreter,highlight:[220,242],desc:"같은 코드와 입력에서 pc·stack·memory·가스를 초기화한다.",annotations:[{lines:[222,227],color:"sky",note:"pc=0, 빈 스택과 메모리, 사례의 실행 예산 20으로 시작한다."},{lines:[240,242],color:"emerald",note:"호출 실패 때 되돌릴 상태를 보관한다. 전역 장부와 임시 스택은 따로 관리한다."}]},
 dispatch: {path:"execution-specs/src/ethereum/forks/shanghai/vm/interpreter.py",lang:"python",code:interpreter,highlight:[255,267],desc:"현재 pc의 바이트를 명령으로 해석한 뒤 해당 구현을 호출한다.",annotations:[{lines:[256,264],color:"sky",note:"pc=0,2,4의 바이트 0x60,0x60,0x01을 순서대로 읽는다. 각 명령이 다음 pc를 갱신한다."}]},
 failure: {path:"execution-specs/src/ethereum/forks/shanghai/vm/interpreter.py",lang:"python",code:interpreter,highlight:[269,280],desc:"예외 종료와 REVERT를 구분하고 실패한 호출의 상태를 복구한다.",annotations:[{lines:[269,276],color:"amber",note:"예외 종료는 남은 가스를 0으로 만든다. REVERT 경로는 이 줄에서 가스를 0으로 만들지 않는다."},{lines:[278,280],color:"emerald",note:"두 실패 모두 해당 호출의 상태 변경을 복원한다. 상위 호출이 실패를 처리하고 계속할 수 있다."}]},
};
