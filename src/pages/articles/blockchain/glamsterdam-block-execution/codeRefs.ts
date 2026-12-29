import type { CodeRef } from "@/components/code/types";
import consensus from "./codebase/consensus-specs/specs/gloas/beacon-chain.md?raw";
import fork from "./codebase/execution-specs/src/ethereum/forks/amsterdam/fork.py?raw";
import bal from "./codebase/execution-specs/src/ethereum/forks/amsterdam/block_access_lists.py?raw";

export const codeRefs: Record<string, CodeRef> = {
 containers: {code:consensus,"path": "consensus-specs/specs/gloas/beacon-chain.md", "highlight": [747, 794], "lang": "python", "desc": "889a389에 고정한 개발용 Gloas 명세에서 약속과 실제 자료를 나눈다. 메인넷 배포 구조는 따로 확인한다.", "annotations": [{"lines": [749, 764], "color": "sky", "note": "block_hash는 약속한 내용을 가리키며 value는 지급할 금액을 Gwei로 표시한다. 예시의 0.01 ETH는 10,000,000 Gwei다."}, {"lines": [777, 785], "color": "emerald", "note": "Envelope에는 실제 자료가 들어 있다. 약속만 읽고 T1과 T2의 실행 자료가 도착했다고 볼 수는 없다."}]},
 bid: {code:consensus,"path": "consensus-specs/specs/gloas/beacon-chain.md", "highlight": [2103, 2156], "lang": "python", "desc": "활동 중인 제작자인지, 서명과 지급 여력, 부모 블록과 시간 칸이 맞는지 확인하고 보류 중인 지급을 기록한다. 실행 결과 95는 따로 검사한다.", "annotations": [{"lines": [2114, 2121], "color": "sky", "note": "일반 제작자의 입찰에서는 제작자가 활동 중인지, 지급 여력과 서명이 있는지 확인한다."}, {"lines": [2129, 2137], "color": "amber", "note": "서명이 지정한 시간 칸과 부모 블록이 이번 입찰 조건과 일치하는지 확인한다."}, {"lines": [2140, 2155], "color": "emerald", "note": "보류 중인 지급을 기록하고 해당 입찰을 저장한다."}]},
 validate: {code:fork,"path": "execution-specs/src/ethereum/forks/amsterdam/fork.py", "highlight": [326, 365], "lang": "python", "desc": "a87891f에서 실행 중에 얻은 BAL 해시와 헤더에 적힌 값을 대조한다. 이 코드만으로 병렬 처리의 실측 성능을 알 수는 없다.", "annotations": [{"lines": [326, 340], "color": "sky", "note": "T1과 T2를 담은 블록을 실행해 접근 목록과 해시를 계산한다."}, {"lines": [362, 363], "color": "amber", "note": "X의 실제 값 90, 95를 반영한 목록의 해시가 헤더의 값과 다르면 블록을 거절한다."}]},
 bal: {code:bal,"path": "execution-specs/src/ethereum/forks/amsterdam/block_access_lists.py", "highlight": [30, 56], "lang": "python", "desc": "거래가 끝날 때마다 저장한 값을 인덱스와 함께 나타내는 자료구조다.", "annotations": [{"lines": [34, 54], "color": "emerald", "note": "두 변화는 인덱스 1의 값 90과 인덱스 2의 값 95다. 실제 주소와 저장 칸은 상위 구조에 담긴다."}]},
};
