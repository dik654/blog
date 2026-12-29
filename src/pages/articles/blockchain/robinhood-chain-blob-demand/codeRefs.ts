import type { CodeRef } from "@/components/code/types";
import config from "./codebase/go-ethereum/params/config.go?raw";
export const codeRefs: Record<string,CodeRef> = {
 mainnet:{path:"go-ethereum/params/config.go",code:config,highlight:[41,75],lang:"go",desc:"커밋 c9a2bc7에서 메인넷 활성화 시각과 실제로 연결된 BlobScheduleConfig를 함께 읽는다.",annotations:[{lines:[64,65],color:"sky",note:"BPO1과 BPO2의 메인넷 적용 시각이다."},{lines:[69,74],color:"emerald",note:"다른 곳에 기본값이 정의돼 있어도 이 메인넷 일정에 연결됐는지 확인한다."}]},
 params:{path:"go-ethereum/params/config.go",code:config,highlight:[350,373],lang:"go",desc:"BPO2의 목표는 14, 상한은 21, 조정 계수는 11684671이다. BPO3와 BPO4의 적용 여부는 메인넷 일정에서 확인한다.",annotations:[{lines:[357,361],color:"sky",note:"본문의 4개 블록 중 첫 블록의 18개는 상한 21 이내이고 목표 14보다 4개 많다."},{lines:[362,373],color:"amber",note:"다음 설정을 메인넷에서 쓰려면 적용 시각도 연결해야 한다."}]},
};
