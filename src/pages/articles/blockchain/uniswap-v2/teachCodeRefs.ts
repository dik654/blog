import type { CodeRef } from "@/components/code/types";
import pair from "./codebase/v2-core/contracts/UniswapV2Pair.sol?raw";
import library from "./codebase/v2-periphery/contracts/libraries/UniswapV2Library.sol?raw";
import router from "./codebase/v2-periphery/contracts/UniswapV2Router02.sol?raw";
export const teachCodeRefs:Record<string,CodeRef>={
 quote:{path:"v2-periphery/contracts/libraries/UniswapV2Library.sol",lang:"solidity",code:library,highlight:[43,50],desc:"Uniswap v2-periphery ed24991 · getAmountOut",annotations:[{lines:[46,49],color:"emerald",note:"token0 100개의 실제 정수 입력은 100000000이다. 입력에 997을 곱한 뒤 reserveOut을 곱해 분자를 만든다. 수수료 반영 입력에 reserve0×1000을 더한 분모로 나누면 token1의 정수 단위로 90661089가 나온다."}]},
 swap:{path:"v2-core/contracts/UniswapV2Pair.sol",lang:"solidity",code:pair,highlight:[159,186],desc:"Uniswap v2-core v1.0.1 · 4dd5906, swap",annotations:[{lines:[170,177],color:"sky",note:"출력을 먼저 보내고 실제 잔액과 이전 저장값에서 입력량을 구한다. token0의 잔액 1100에서 이전 잔액 1000을 빼면 입력량은 100이다."},{lines:[180,182],color:"emerald",note:"token0의 조정 잔액은 1100×1000−100×3=1099700이다. token1의 조정 잔액을 곱해 이전 잔액의 곱×1000000 이상인지 검사한다."}]},
 mint:{path:"v2-core/contracts/UniswapV2Pair.sol",lang:"solidity",code:pair,highlight:[109,129],desc:"같은 커밋 · mint",annotations:[{lines:[117,124],color:"emerald",note:"최초 공급과 추가 공급을 구분한다. 이 예에서 LP 표시 단위가 0.000001이면 최소 잠금량 1000 raw는 0.001이다."}]},
 protocolFee:{path:"v2-core/contracts/UniswapV2Pair.sol",lang:"solidity",code:pair,highlight:[88,107],desc:"같은 커밋 · _mintFee",annotations:[{lines:[93,101],color:"emerald",note:"rootK가 1100, rootKLast가 1000, 공급량이 1000인 예에서 1000×100/(5500+1000)≈15.384615 LP를 얻는다."},{lines:[104,105],color:"amber",note:"수수료를 껐는데 이전 기록이 남아 있으면 kLast를 0으로 바꾼다."}]},
 router:{path:"v2-periphery/contracts/UniswapV2Router02.sol",lang:"solidity",code:router,highlight:[224,237],desc:"Uniswap v2-periphery ed24991 · swapExactTokensForTokens",annotations:[{lines:[230,236],color:"sky",note:"실행할 때 경로의 출력량을 구하고 최저 수령량을 검사한 뒤 첫 Pair로 입력을 보낸다. 앞서 본 견적을 보장하지는 않는다."}]},
 twap:{path:"v2-core/contracts/UniswapV2Pair.sol",lang:"solidity",code:pair,highlight:[72,85],desc:"같은 커밋 · _update",annotations:[{lines:[74,80],color:"violet",note:"이전 잔액 비율에 경과한 초를 곱해 가격을 누적하고 저장한 잔액을 갱신한다. uint32 시각의 모듈러 뺄셈은 해당 Solidity 버전에서 의도한 동작이다."}]},
};
