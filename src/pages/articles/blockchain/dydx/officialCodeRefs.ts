import type { CodeRef } from "@/components/code/types";

export const officialDydxCodeRefs: Record<string, CodeRef> = {
  "dydx-order-flags": {
    path: "protocol/x/clob/types/order_id.go",
    lang: "go",
    highlight: [1, 27],
    desc: "v9.7.1에서 OrderId 구분값으로 단기 주문과 상태를 저장할 주문을 나누는 코드다.",
    code: `const (
    OrderIdFlags_ShortTerm    = uint32(0)
    OrderIdFlags_Conditional  = uint32(32)
    OrderIdFlags_LongTerm     = uint32(64)
    OrderIdFlags_Twap         = uint32(128)
    OrderIdFlags_TwapSuborder = uint32(256)
)

func (o *OrderId) IsShortTermOrder() bool {
    return o.OrderFlags == OrderIdFlags_ShortTerm
}

func (o *OrderId) IsConditionalOrder() bool {
    return o.OrderFlags == OrderIdFlags_Conditional
}

func (o *OrderId) IsTwapOrder() bool {
    return o.OrderFlags == OrderIdFlags_Twap
}

func (o *OrderId) IsLongTermOrder() bool {
    return o.OrderFlags == OrderIdFlags_LongTerm
}

func (o *OrderId) IsStatefulOrder() bool {
    return o.IsLongTermOrder() || o.IsConditionalOrder() ||
        o.IsTwapOrder() || o.IsTwapSuborder()
}`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "숫자로 된 구분값이 주문의 보관과 만료 방식을 정한다." },
      { lines: [9, 11], color: "emerald", note: "구분값이 0인 주문만 단기 주문이다." },
      { lines: [24, 27], color: "amber", note: "나머지 네 유형은 모두 상태를 저장한다." },
    ],
  },
  "dydx-prepare-proposal": {
    path: "protocol/app/prepare/prepare_proposal.go",
    lang: "go",
    highlight: [1, 23],
    desc: "제안자가 노드의 작업 대기열을 MsgProposedOperations로 묶어 제안 블록에 넣는 부분이다.",
    code: `// Gather "Other" group messages.
otherBytesAllocated := txs.GetAvailableBytes() / 4
otherTxsToInclude, otherTxsRemainder := GetGroupMsgOther(
    txsWithoutDisallowMsgs,
    otherBytesAllocated,
)
if len(otherTxsToInclude) > 0 {
    if err := txs.AddOtherTxs(otherTxsToInclude); err != nil {
        return &abci.ResponsePrepareProposal{Txs: [][]byte{}}, nil
    }
}

// Gather "OperationsRelated" group messages.
operationsTxResp, err := GetProposedOperationsTx(
    ctx,
    txConfig,
    clobKeeper,
)
if err != nil {
    return &EmptyResponse, nil
}
if err := txs.SetProposedOperationsTx(operationsTxResp.Tx); err != nil {
    return &abci.ResponsePrepareProposal{Txs: [][]byte{}}, nil
}`,
    annotations: [
      { lines: [1, 10], color: "sky", note: "일반 트랜잭션에 남은 바이트의 약 25%를 먼저 배정한다." },
      { lines: [12, 18], color: "emerald", note: "지정가 주문장의 대기열을 별도의 작업 제안 트랜잭션으로 만든다." },
      { lines: [19, 23], color: "rose", note: "만들거나 삽입하지 못하면 잘못된 후보를 내지 않도록 빈 제안을 반환한다." },
    ],
  },
  "dydx-process-proposal": {
    path: "protocol/app/process/process_proposal.go",
    lang: "go",
    highlight: [1, 22],
    desc: "검증자는 제안한 트랜잭션의 형식, 순서와 필수 메시지를 검사한 뒤 ACCEPT 또는 REJECT로 답한다.",
    code: `txs, err := DecodeProcessProposalTxs(
    ctx,
    txConfig.TxDecoder(),
    req,
    bridgeKeeper,
    pricesTxDecoder,
)
if err != nil {
    recordErrorMetricsWithLabel(metrics.Decode)
    return &abci.ResponseProcessProposal{
        Status: abci.ResponseProcessProposal_REJECT,
    }, nil
}

if err = txs.Validate(); err != nil {
    recordErrorMetricsWithLabel(metrics.Validate)
    return &abci.ResponseProcessProposal{
        Status: abci.ResponseProcessProposal_REJECT,
    }, nil
}

return &abci.ResponseProcessProposal{
    Status: abci.ResponseProcessProposal_ACCEPT,
}, nil`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "먼저 제안의 바이트를 프로토콜이 기대하는 트랜잭션 묶음으로 읽는다." },
      { lines: [8, 12], color: "rose", note: "해석할 수 없으면 제안 전체를 거절한다." },
      { lines: [14, 19], color: "amber", note: "순서, 필수로 삽입한 메시지와 ValidateBasic 검사 중 하나라도 통과하지 못하면 거절한다." },
      { lines: [21, 24], color: "emerald", note: "ACCEPT가 나와도 각 체결의 상태가 최종 확정되지는 않았다." },
    ],
  },
  "dydx-proposed-operations": {
    path: "protocol/x/clob/keeper/msg_server_proposed_operations.go",
    lang: "go",
    highlight: [1, 12],
    desc: "FinalizeBlock을 실행하는 중에 MsgProposedOperations를 넘겨 각 노드의 처리기가 같은 상태 변화를 재현하는 부분이다.",
    code: `func (k msgServer) ProposedOperations(
    goCtx context.Context,
    msg *types.MsgProposedOperations,
) (*types.MsgProposedOperationsResponse, error) {
    ctx := lib.UnwrapSDKContext(goCtx, types.ModuleName)

    if err := k.Keeper.ProcessProposerOperations(
        ctx,
        msg.GetOperationsQueue(),
    ); err != nil {
        return nil, err
    }
    return &types.MsgProposedOperationsResponse{}, nil
}`,
    annotations: [
      { lines: [1, 5], color: "sky", note: "합의에 참여하는 프로그램의 SDK 실행 환경에서 처리한다." },
      { lines: [7, 10], color: "emerald", note: "처리기는 제안자가 고른 작업을 같은 순서로 다시 실행한다." },
      { lines: [10, 12], color: "rose", note: "작업 하나라도 실패하면 성공 응답을 만들지 않는다." },
    ],
  },
  "dydx-indexer-event": {
    path: "protocol/indexer/indexer_manager/event_manager.go",
    lang: "go",
    highlight: [1, 27],
    desc: "확정한 블록의 버전별 이벤트를 인덱서 메시지로 내보내는 부분이다.",
    code: `func (i *indexerEventManagerImpl) AddTxnEvent(
    ctx sdk.Context,
    subType string,
    version uint32,
    dataBytes []byte,
) {
    if i.Enabled() {
        addTxnEvent(
            ctx,
            subType,
            version,
            i.indexerEventsTransientStoreKey,
            dataBytes,
        )
    }
}

// ProduceBlock is called in EndBlocker after all onchain events exist.
func (i *indexerEventManagerImpl) ProduceBlock(
    ctx sdk.Context,
) *IndexerTendermintBlock {
    if i.Enabled() {
        return produceBlock(ctx, i.indexerEventsTransientStoreKey)
    }
    return nil
}`,
    annotations: [
      { lines: [1, 14], color: "sky", note: "세부 유형, 버전, 바이트와 블록 안의 순서를 임시 저장소에 모은다." },
      { lines: [16, 22], color: "emerald", note: "EndBlocker에서 한 블록의 체인 이벤트를 묶는다." },
      { lines: [23, 25], color: "amber", note: "인덱서가 꺼져 있어도 조회 장부만 비어 있을 뿐 체인의 상태 변화가 취소되지는 않는다." },
    ],
  },
};
