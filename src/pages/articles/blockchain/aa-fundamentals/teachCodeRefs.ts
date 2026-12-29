import type { CodeRef, FileNode } from "@/components/code/types";
import base from "../../crypto/pq-sources/codebase/account-abstraction/contracts/core/BaseAccount.sol?raw";
import entry from "../../crypto/pq-sources/codebase/account-abstraction/contracts/core/EntryPoint.sol?raw";
import nonce from "../../crypto/pq-sources/codebase/account-abstraction/contracts/core/NonceManager.sol?raw";
const ref=(path:string,code:string,highlight:[number,number],desc:string,annotations:CodeRef["annotations"]):CodeRef=>({path:"account-abstraction/contracts/core/"+path,code,lang:"solidity",highlight,desc,annotations});
export const codeRefs:Record<string,CodeRef>={
 prefund:ref("EntryPoint.sol",entry,[481,499],"1c6b669 공식 원문. 대납자 검증·후처리까지 포함해 예약할 최대 비용을 구한다.",[{lines:[489,496],color:"sky",note:"20k+40k+20k+20k+50k=150k gas로 가정했다. 여기에 최대 가격(maxFee) 20 Gwei를 곱하면 0.003 ETH다."}]),
 settlement:ref("EntryPoint.sol",entry,[919,937],"실제 비용을 계산하고 남은 예약액을 환급한다.",[{lines:[919,920],color:"sky",note:"청구량 100k gas와 가스당 10 Gwei를 가정하면 0.001 ETH다."},{lines:[934,937],color:"emerald",note:"0.003−0.001=0.002 ETH를 돌려준다. 남은 예치금 0.007 ETH에 더하면 0.009 ETH가 된다."}]),
 validation:ref("BaseAccount.sol",base,[80,108],"알려진 EntryPoint인지 확인한 뒤 계정별 서명 검증을 호출한다.",[{lines:[86,89],color:"sky",note:"승인 검사와 부족한 비용 확보는 따로 호출한다. 여기에 30분 동안 100개라는 한도를 적용하려면 별도 정책이 필요하다."}]),
 nonce:ref("NonceManager.sol",nonce,[27,38],"계정과 key마다 저장한 순번을 요청 번호와 비교한다.",[{lines:[33,37],color:"emerald",note:"key 0의 순번 7과 요청 번호 7이 같으면 8로 올린다. 상위 검증이 취소되면 순번도 원래 값으로 돌아간다."}]),
 loops:ref("EntryPoint.sol",entry,[77,96],"요청들을 먼저 검증하고 뒤의 반복문에서 실행한다.",[{lines:[85,85],color:"sky",note:"7번 요청의 서명과 nonce, 비용 조건을 검증한다."},{lines:[90,94],color:"emerald",note:"실행과 비용 징수가 끝나면 제출자가 지정한 수령인(beneficiary)에게 보상한다."}]),
 execute:ref("BaseAccount.sol",base,[45,55],"계정이 자산 계약의 함수를 호출한다.",[{lines:[48,53],color:"emerald",note:"예시의 target은 USDC, ETH value는 0이다. data에는 Bob에게 40개를 보내는 호출이 들어간다. 전송 호출이 실패하면 계정 실행을 되돌린다."}]),
 validity:ref("EntryPoint.sol",entry,[769,788],"계정이 반환한 검증 자료를 해석해 현재 시각 또는 블록 번호의 유효 구간을 확인한다.",[{lines:[777,785],color:"amber",note:"현재 시각이 validUntil보다 늦거나 validAfter 이하면 시간 범위를 벗어난다. 10분째는 만료 시각인 30분 이내다."}]),
 batch:ref("BaseAccount.sol",base,[57,78],"여러 호출을 순서대로 실행하다 하나라도 실패하면 묶음을 되돌린다.",[{lines:[67,74],color:"amber",note:"소유자가 허용한 approve와 swap에서 두 번째 호출이 실패하면 앞서 한 승인도 함께 되돌린다. 임시 열쇠에는 이 묶음을 허용하지 않았다."}]),
};

export const teachFileTree:FileNode={name:"account-abstraction",type:"dir",children:[{name:"contracts/core",type:"dir",children:[{name:"EntryPoint.sol",type:"file",path:"account-abstraction/contracts/core/EntryPoint.sol",codeKey:"prefund"},{name:"BaseAccount.sol",type:"file",path:"account-abstraction/contracts/core/BaseAccount.sol",codeKey:"execute"},{name:"NonceManager.sol",type:"file",path:"account-abstraction/contracts/core/NonceManager.sol",codeKey:"nonce"}]}]};
