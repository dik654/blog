import type { CodeRef } from "@/components/code/types";

export const officialUniswapV4CodeRefs: Record<string, CodeRef> = {
  "v4-pool-key": {
    path: "src/types/PoolKey.sol · src/types/PoolId.sol",
    lang: "solidity",
    highlight: [1, 22],
    desc: "v4-core v4.0.0 커밋 e50237c에서 PoolKey의 다섯 값을 해시해 풀 하나를 구별한다. 한국어 설명을 주석으로 덧붙였다.",
    code: `// 한 풀을 가리키는 값 전체다.
struct PoolKey {
    Currency currency0;
    Currency currency1;
    uint24 fee;
    int24 tickSpacing;
    IHooks hooks;
}

// 토큰 쌍이 같아도 fee, tickSpacing, hooks가 다르면 PoolId도 달라진다.
function toId(PoolKey memory poolKey)
    internal pure returns (PoolId poolId)
{
    assembly ("memory-safe") {
        // PoolKey는 32바이트 슬롯 다섯 개로 모두 0xa0바이트다.
        poolId := keccak256(poolKey, 0xa0)
    }
}`,
    annotations: [
      { lines: [1, 8], color: "sky", note: "PoolKey에는 토큰 쌍과 수수료, 눈금 간격, 훅 주소가 들어간다." },
      { lines: [10, 19], color: "emerald", note: "다섯 슬롯을 함께 해시하면 PoolManager의 _pools에서 상태를 찾는 PoolId가 된다." },
    ],
  },
  "v4-unlock": {
    path: "src/PoolManager.sol",
    lang: "solidity",
    highlight: [1, 16],
    desc: "같은 커밋에서 라우터에 잠시 제어권을 넘긴다. 콜백이 끝난 뒤 미정산 통화가 하나라도 있으면 거래 전체를 거절한다.",
    code: `function unlock(bytes calldata data)
    external returns (bytes memory result)
{
    // 이미 열린 정산 구간은 다시 열 수 없다.
    if (Lock.isUnlocked()) AlreadyUnlocked.selector.revertWith();

    Lock.unlock();

    // 호출자인 라우터가 콜백 안에서 교환하고 대금을 정산한다.
    result = IUnlockCallback(msg.sender).unlockCallback(data);

    // 낼 양이나 받을 양이 남으면 앞선 변화도 모두 되돌린다.
    if (NonzeroDeltaCount.read() != 0)
        CurrencyNotSettled.selector.revertWith();
    Lock.lock();
}`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "중첩 unlock을 막고 임시 잠금을 푼다." },
      { lines: [9, 10], color: "emerald", note: "관리 계약이 부르는 콜백의 주인은 msg.sender인 라우터다. 사용자 계정(EOA)과 구별해야 한다." },
      { lines: [12, 16], color: "rose", note: "콜백이 돌아올 때 차액이 남은 항목 수가 0이어야 다시 잠그고 성공한다." },
    ],
  },
  "v4-swap-account": {
    path: "src/PoolManager.sol",
    lang: "solidity",
    highlight: [1, 32],
    desc: "같은 커밋에서 PoolKey로 풀을 찾고 교환 전후의 훅을 거쳐 라우터 주소에 차액을 기록한다.",
    code: `function swap(PoolKey memory key, SwapParams memory params, bytes calldata hookData)
    external onlyWhenUnlocked returns (BalanceDelta swapDelta)
{
    if (params.amountSpecified == 0)
        SwapAmountCannotBeZero.selector.revertWith();

    // PoolKey 전체에서 구한 PoolId로 해당 풀의 상태를 찾는다.
    PoolId id = key.toId();
    Pool.State storage pool = _getPool(id);
    pool.checkPoolInitialized();

    // 주소에서 해당 권한을 켰을 때만 beforeSwap을 실행한다.
    (int256 amountToSwap, BeforeSwapDelta beforeDelta, uint24 feeOverride) =
        key.hooks.beforeSwap(key, params, hookData);

    // 이 풀의 상태에 V3와 같은 집중 유동성 계산을 적용한다.
    swapDelta = _swap(pool, id, Pool.SwapParams({
        tickSpacing: key.tickSpacing,
        zeroForOne: params.zeroForOne,
        amountSpecified: amountToSwap,
        sqrtPriceLimitX96: params.sqrtPriceLimitX96,
        lpFeeOverride: feeOverride
    }), params.zeroForOne ? key.currency0 : key.currency1);

    // 권한이 있는 afterSwap 훅은 계산한 차액을 조정할 수 있다.
    BalanceDelta hookDelta;
    (swapDelta, hookDelta) =
        key.hooks.afterSwap(key, params, swapDelta, hookData, beforeDelta);

    // 주고받을 최종 수량은 호출자인 라우터 주소의 임시 장부에 기록한다.
    if (hookDelta != BalanceDeltaLibrary.ZERO_DELTA)
        _accountPoolBalanceDelta(key, hookDelta, address(key.hooks));
    _accountPoolBalanceDelta(key, swapDelta, msg.sender);
}`,
    annotations: [
      { lines: [1, 10], color: "sky", note: "잠금이 풀린 동안에만 교환한다. PoolKey로 고른 풀의 상태만 바뀐다." },
      { lines: [12, 23], color: "emerald", note: "훅의 전처리를 거친 뒤 풀의 교환량을 계산한다. 관리 계약은 하나지만 풀마다 가격은 따로 둔다." },
      { lines: [25, 32], color: "amber", note: "훅과 라우터의 차액은 서로 다른 주소에 기록한다. 마지막 정산 때 두 주소를 모두 검사한다." },
    ],
  },
  "v4-router-settlement": {
    path: "src/test/PoolSwapTest.sol",
    lang: "solidity",
    highlight: [1, 38],
    desc: "같은 커밋의 공식 테스트 라우터는 잠금을 푼 뒤 콜백에서 음수 차액을 settle로 정산하고 양수 차액을 take로 인출한다.",
    code: `function swap(PoolKey memory key, SwapParams memory params, TestSettings memory settings, bytes memory hookData)
    external returns (BalanceDelta delta)
{
    // 라우터가 PoolManager의 unlock을 부르며 자신의 콜백에 쓸 자료를 보낸다.
    delta = abi.decode(manager.unlock(abi.encode(
        CallbackData(msg.sender, settings, key, params, hookData)
    )), (BalanceDelta));
}

function unlockCallback(bytes calldata rawData)
    external returns (bytes memory)
{
    // 콜백의 호출자는 PoolManager로 제한한다.
    require(msg.sender == address(manager));
    CallbackData memory data = abi.decode(rawData, (CallbackData));

    BalanceDelta delta = manager.swap(data.key, data.params, data.hookData);
    int256 delta0 = data.key.currency0.getDelta(address(this));
    int256 delta1 = data.key.currency1.getDelta(address(this));

    // 음수는 라우터가 PoolManager에 낼 양이다.
    if (delta0 < 0)
        data.key.currency0.settle(manager, data.sender, uint256(-delta0), false);
    if (delta1 < 0)
        data.key.currency1.settle(manager, data.sender, uint256(-delta1), false);

    // 양수는 라우터가 사용자에게 꺼내 줄 수 있는 양이다.
    if (delta0 > 0)
        data.key.currency0.take(manager, data.sender, uint256(delta0), false);
    if (delta1 > 0)
        data.key.currency1.take(manager, data.sender, uint256(delta1), false);

    return abi.encode(delta);
}`,
    annotations: [
      { lines: [1, 8], color: "sky", note: "외부 교환 함수가 PoolManager.unlock을 부르면 관리 계약은 그 라우터의 콜백을 호출한다." },
      { lines: [10, 20], color: "emerald", note: "콜백에서는 호출자를 확인한 뒤 교환하고 라우터 주소의 통화별 차액을 읽는다." },
      { lines: [22, 33], color: "amber", note: "부호는 라우터가 주고받을 양을 가리킨다. 음수는 settle로, 양수는 take로 0을 만든다." },
    ],
  },
  "v4-settle-take": {
    path: "src/PoolManager.sol",
    lang: "solidity",
    highlight: [1, 35],
    desc: "같은 커밋에서 ERC-20 입금은 sync 뒤 실제 잔액이 늘어난 만큼만 인정한다. take는 받을 수량을 줄이고 토큰을 보낸다.",
    code: `function sync(Currency currency) external {
    // ERC-20을 받기 전 현재 PoolManager의 잔액을 임시 기준값으로 저장한다.
    uint256 balance = currency.balanceOfSelf();
    CurrencyReserves.syncCurrencyAndReserves(currency, balance);
}

function settle() external payable onlyWhenUnlocked returns (uint256) {
    Currency currency = CurrencyReserves.getSyncedCurrency();
    uint256 reservesBefore = CurrencyReserves.getSyncedReserves();
    uint256 reservesNow = currency.balanceOfSelf();
    uint256 paid = reservesNow - reservesBefore;

    // 실제로 받은 양만큼 음수인 차액이 0에 가까워진다.
    _accountDelta(currency, paid.toInt128(), msg.sender);
    return paid;
}

function take(Currency currency, address to, uint256 amount)
    external onlyWhenUnlocked
{
    // 꺼낸 양만큼 양수인 차액을 0에 가깝게 줄인 뒤 전송한다.
    _accountDelta(currency, -(amount.toInt128()), msg.sender);
    currency.transfer(to, amount);
}

function _accountDelta(Currency currency, int128 delta, address target) internal {
    (int256 previous, int256 next) = currency.applyDelta(target, delta);

    // 차액이 0이 되거나 0에서 다른 값으로 바뀔 때만 미정산 항목 수를 바꾼다.
    if (next == 0) NonzeroDeltaCount.decrement();
    else if (previous == 0) NonzeroDeltaCount.increment();
}`,
    annotations: [
      { lines: [1, 15], color: "sky", note: "ERC-20은 sync 이후 실제 잔액이 증가한 만큼만 settle로 정산한다." },
      { lines: [17, 23], color: "emerald", note: "take는 받을 수량을 먼저 줄인 뒤 토큰을 전송한다." },
      { lines: [25, 31], color: "violet", note: "차액이 0을 오갈 때만 미정산 항목 수를 바꾸므로 unlock이 끝날 때 모든 금액을 확인할 필요가 없다." },
    ],
  },
  "v4-hook-flags": {
    path: "src/libraries/Hooks.sol",
    lang: "solidity",
    highlight: [1, 30],
    desc: "같은 커밋에서 훅 주소의 하위 14비트로 활성 콜백과 차액 반환 권한을 표시한다.",
    code: `// 훅 주소의 하위 14비트만 권한 표시로 쓴다.
uint160 constant ALL_HOOK_MASK = uint160((1 << 14) - 1);

uint160 constant BEFORE_INITIALIZE_FLAG = 1 << 13;
uint160 constant AFTER_INITIALIZE_FLAG = 1 << 12;
uint160 constant BEFORE_ADD_LIQUIDITY_FLAG = 1 << 11;
uint160 constant AFTER_ADD_LIQUIDITY_FLAG = 1 << 10;
uint160 constant BEFORE_REMOVE_LIQUIDITY_FLAG = 1 << 9;
uint160 constant AFTER_REMOVE_LIQUIDITY_FLAG = 1 << 8;
uint160 constant BEFORE_SWAP_FLAG = 1 << 7;
uint160 constant AFTER_SWAP_FLAG = 1 << 6;
uint160 constant BEFORE_DONATE_FLAG = 1 << 5;
uint160 constant AFTER_DONATE_FLAG = 1 << 4;

// 이 네 표시 중 해당 권한이 있어야 훅이 차액을 조정해 반환할 수 있다.
uint160 constant BEFORE_SWAP_RETURNS_DELTA_FLAG = 1 << 3;
uint160 constant AFTER_SWAP_RETURNS_DELTA_FLAG = 1 << 2;
uint160 constant AFTER_ADD_LIQUIDITY_RETURNS_DELTA_FLAG = 1 << 1;
uint160 constant AFTER_REMOVE_LIQUIDITY_RETURNS_DELTA_FLAG = 1 << 0;

function isValidHookAddress(IHooks self, uint24 fee) internal pure returns (bool) {
    // 해당 단계의 콜백을 켜지 않고 차액 반환 권한만 켤 수는 없다.
    if (!self.hasPermission(BEFORE_SWAP_FLAG)
        && self.hasPermission(BEFORE_SWAP_RETURNS_DELTA_FLAG)) return false;
    if (!self.hasPermission(AFTER_SWAP_FLAG)
        && self.hasPermission(AFTER_SWAP_RETURNS_DELTA_FLAG)) return false;

    return address(self) == address(0)
        ? !fee.isDynamicFee()
        : (uint160(address(self)) & ALL_HOOK_MASK > 0 || fee.isDynamicFee());
}`,
    annotations: [
      { lines: [1, 13], color: "sky", note: "주소의 비트로 어느 단계에서 콜백을 부를지 PoolKey에 고정한다." },
      { lines: [15, 19], color: "amber", note: "차액 반환 권한을 따로 표시한 훅은 회계 결과를 조정할 수 있다." },
      { lines: [21, 30], color: "rose", note: "권한 표시의 조합이 유효한지 검사해도 훅의 경제적 안전성이나 사용자 인증까지 보장하지는 않는다." },
    ],
  },
};
