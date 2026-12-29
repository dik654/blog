import type { CodeRef } from "@/components/code/types";

export const officialInitiaEvmCodeRefs: Record<string, CodeRef> = {
  "rpc-ingress": {
    path: "minievm/jsonrpc/backend/tx.go",
    lang: "go",
    highlight: [1, 31],
    desc: "SendRawTransaction과 SendTx — 원본 Ethereum 거래를 해석하고 Cosmos 거래로 바꿔 BroadcastTxSync에 넘긴다.",
    code: `func (b *JSONRPCBackend) SendRawTransaction(input hexutil.Bytes) (common.Hash, error) {
    tx := new(coretypes.Transaction)
    if err := tx.UnmarshalBinary(input); err != nil {
        return common.Hash{}, err
    }

    if !tx.Protected() {
        return common.Hash{}, errors.New("only replay-protected (EIP-155) transactions allowed over RPC")
    }

    if err := b.SendTx(tx); err != nil {
        return common.Hash{}, err
    }

    return tx.Hash(), nil
}

func (b *JSONRPCBackend) SendTx(tx *coretypes.Transaction) error {
    queryCtx, closer, err := b.getQueryCtx()
    if closer != nil {
        defer closer.Close()
    }
    if err != nil {
        return NewReadinessError(err.Error())
    }

    cosmosTx, err := keeper.NewTxUtils(b.app.EVMKeeper).ConvertEthereumTxToCosmosTx(queryCtx, tx)
    if err != nil {
        return err
    }

    txBytes, err := b.app.TxEncode(cosmosTx)
    if err != nil {
        return err
    }

    res, err := b.clientCtx.BroadcastTxSync(txBytes)
    if err != nil {
        return err
    } else if res.Code != 0 {
        return errors.New(res.RawLog)
    }

    return nil
}`,
    annotations: [
      { lines: [1, 15], color: "sky", note: "원본 바이트를 해석하고 EIP-155를 검사한 뒤 원래 Ethereum 해시를 돌려준다." },
      { lines: [17, 27], color: "emerald", note: "Ethereum 거래를 Cosmos SDK 거래 형식으로 바꾼다." },
      { lines: [29, 40], color: "amber", note: "BroadcastTxSync의 성공은 응답을 기다린 전송의 답일 뿐 블록 commit 확인이 아니다." },
    ],
  },
  "ethereum-envelope": {
    path: "minievm/x/evm/types/txutils.go",
    lang: "go",
    highlight: [1, 39],
    desc: "ConvertEthereumTxToCosmosTx — 보낸 사람과 서명·nonce·gas·value·data를 MsgCall 또는 MsgCreate가 든 SDK 거래로 옮긴다.",
    code: `// get tx sender
ethSender, err := coretypes.Sender(signer, ethTx)
if err != nil {
    return nil, err
}

// construct signature
sig := signing.SignatureV2{
    PubKey:   compressedPubKey,
    Data:     sigData,
    Sequence: ethTx.Nonce(),
}

sender, err := ac.BytesToString(ethSender.Bytes())
if err != nil {
    return nil, err
}

sdkMsgs := []sdk.Msg{}
if ethTx.To() == nil {
    sdkMsgs = append(sdkMsgs, &MsgCreate{
        Sender: sender, Code: hexutil.Encode(ethTx.Data()),
        Value: math.NewIntFromBigInt(value), AccessList: accessList,
    })
} else {
    sdkMsgs = append(sdkMsgs, &MsgCall{
        Sender: sender, ContractAddr: ethTx.To().String(),
        Input: hexutil.Encode(ethTx.Data()),
        Value: math.NewIntFromBigInt(value), AccessList: accessList,
        AuthList: authList,
    })
}

txBuilder := authtx.NewTxConfig(cdc, authtx.DefaultSignModes).NewTxBuilder()
if err = txBuilder.SetMsgs(sdkMsgs...); err != nil {
    return nil, err
}
txBuilder.SetFeeAmount(feeAmount)
txBuilder.SetGasLimit(enforcedGasLimit)
if err = txBuilder.SetSignatures(sig); err != nil {
    return nil, err
}`,
    annotations: [
      { lines: [1, 5], color: "sky", note: "Chain ID에 맞는 signer로 Ethereum 거래를 보낸 사람을 되찾는다." },
      { lines: [7, 17], color: "emerald", note: "Ethereum nonce는 SDK 서명의 sequence로 보존된다." },
      { lines: [19, 31], color: "amber", note: "to가 있으면 MsgCall, 없으면 MsgCreate로 바꾼다." },
      { lines: [33, 40], color: "rose", note: "메시지, 수수료, gas, Ethereum 서명 방식의 서명을 SDK 거래 하나에 담는다." },
    ],
  },
  "ante-sequence": {
    path: "minievm/app/ante/sequence.go",
    lang: "go",
    highlight: [1, 25],
    desc: "IncrementSequenceDecorator — Ante에서 서명자의 sequence를 올리고 context에 flag를 남긴다.",
    code: `func (isd IncrementSequenceDecorator) AnteHandle(
    ctx sdk.Context, tx sdk.Tx, simulate bool, next sdk.AnteHandler,
) (sdk.Context, error) {
    sigTx, ok := tx.(authsigning.SigVerifiableTx)
    if !ok {
        return ctx, errorsmod.Wrap(sdkerrors.ErrTxDecode, "invalid transaction type")
    }

    signers, err := sigTx.GetSigners()
    if err != nil {
        return sdk.Context{}, err
    }

    for _, signer := range signers {
        acc := isd.ak.GetAccount(ctx, signer)
        if err := acc.SetSequence(acc.GetSequence() + 1); err != nil {
            panic(err)
        }
        isd.ak.SetAccount(ctx, acc)
    }

    incremented := true
    ctx = ctx.WithValue(evmtypes.CONTEXT_KEY_SEQUENCE_INCREMENTED, &incremented)
    return next(ctx, tx, simulate)
}`,
    annotations: [
      { lines: [9, 19], color: "emerald", note: "Alice의 sequence 7을 거래용 임시 사본에서 8로 올린다." },
      { lines: [21, 23], color: "amber", note: "뒤의 x/evm message server가 두 번 올리지 않도록 flag를 넘긴다." },
    ],
  },
  "baseapp-ante-commit": {
    path: "initia-cosmos-sdk/baseapp/baseapp.go",
    lang: "go",
    highlight: [1, 34],
    desc: "BaseApp.runTx — 성공한 Ante cache는 메시지를 실행하기 전에 블록 작업 상태에 쓰고, message cache는 전부 성공했을 때만 쓴다.",
    code: `commitAnteCache = func() {
    if msCache != nil {
        msCache.Write()
    }
    anteEvents = events.ToABCIEvents()
}

if mode == execModeCheck {
    mempoolCtx = ctx.WithMultiStore(msCache)
} else {
    commitAnteCache()
    commitAnteCache = nil
}

// Create a new Context based off of the existing Context with a MultiStore branch
// in case message processing fails.
runMsgCtx, msCache := app.cacheTxContext(ctx, txBytes)

msgsV2, err := tx.GetMsgsV2()
if err == nil {
    result, err = app.runMsgs(runMsgCtx, msgs, msgsV2, mode)
}

if err == nil {
    if mode == execModeFinalize {
        consumeBlockGas()
        msCache.Write()
    }

    if len(anteEvents) > 0 && (mode == execModeFinalize || mode == execModeSimulate) {
        result.Events = append(anteEvents, result.Events...)
    }
}`,
    annotations: [
      { lines: [1, 12], color: "amber", note: "FinalizeBlock 경로에서는 성공한 Ante cache를 runMsgs보다 먼저 지금의 블록 상태에 쓴다." },
      { lines: [15, 21], color: "sky", note: "EVM을 포함한 메시지 실행은 그 위에 새 CacheMultiStore 사본을 만든다." },
      { lines: [23, 29], color: "emerald", note: "메시지 사본은 실행이 전부 성공했을 때만 쓴다." },
      { lines: [30, 33], color: "rose", note: "따라서 메시지가 실패해도 이미 반영한 Ante의 sequence 증가까지 저절로 되돌리지는 않는다." },
    ],
  },
  "sequence-reconcile": {
    path: "minievm/x/evm/keeper/msg_server.go",
    lang: "go",
    highlight: [1, 34],
    desc: "handleSequenceIncremented — Ante와 EVM Call/Create의 nonce 증가 규칙을 맞춰 한 번만 늘게 한다.",
    code: `// In the Cosmos SDK, the sequence number is incremented in the ante handler.
// In the EVM, the sequence number is incremented during the execution of create and create2 messages.
func (k *msgServerImpl) handleSequenceIncremented(
    ctx context.Context, sender sdk.AccAddress, isCreate bool,
) error {
    sdkCtx := sdk.UnwrapSDKContext(ctx)
    if sdkCtx.Value(types.CONTEXT_KEY_SEQUENCE_INCREMENTED) == nil {
        return nil
    }

    incremented := sdkCtx.Value(types.CONTEXT_KEY_SEQUENCE_INCREMENTED).(*bool)
    if isCreate && *incremented {
        acc := k.accountKeeper.GetAccount(ctx, sender)
        if err := acc.SetSequence(acc.GetSequence() - 1); err != nil {
            return err
        }
        k.accountKeeper.SetAccount(ctx, acc)
    } else if !isCreate && !*incremented {
        acc := k.accountKeeper.GetAccount(ctx, sender)
        if err := acc.SetSequence(acc.GetSequence() + 1); err != nil {
            return err
        }
        k.accountKeeper.SetAccount(ctx, acc)
    }

    *incremented = false
    return nil
}`,
    annotations: [
      { lines: [1, 2], color: "sky", note: "Cosmos Ante와 EVM CREATE는 sequence를 올리는 자리가 다르다." },
      { lines: [12, 17], color: "amber", note: "CREATE는 Ante의 증가를 되돌려 EVM 자체의 nonce 증가와 겹치지 않게 한다." },
      { lines: [18, 24], color: "emerald", note: "flag가 false인 CALL, 곧 같은 거래에서 앞선 메시지가 Ante의 증가분을 이미 쓴 뒤라면 message server가 한 번 올린다." },
      { lines: [26, 27], color: "rose", note: "같은 context의 두 번째 메시지가 flag를 다시 쓰지 못하게 한다." },
    ],
  },
  "evm-call": {
    path: "minievm/x/evm/keeper/context.go",
    lang: "go",
    highlight: [1, 42],
    desc: "EVMCall — EVM 호출을 실행하고 StateDB의 후보 변경을 합친 뒤 예약해 둔 Cosmos 메시지를 실행(dispatch)한다.",
    code: `retBz, gasRemaining, err := evm.Call(
    caller,
    contractAddr,
    inputBz,
    gasRemaining,
    value,
)

gasUsed := types.CalGasUsed(gasBalance, gasRemaining, evm.StateDB.GetRefund())
consumeGas(sdkCtx, gasUsed, gasRemaining, "EVM gas consumption")
if err != nil {
    if err == vm.ErrExecutionReverted {
        return nil, nil, types.NewRevertError(common.CopyBytes(retBz))
    }
    return nil, nil, types.ErrEVMCallFailed.Wrap(err.Error())
}

// commit state transition
stateDB := evm.StateDB.(types.StateDB)
if err := stateDB.Commit(); err != nil {
    return nil, nil, err
}

retHex := hexutil.Encode(retBz)
logs := stateDB.Logs()

sdkCtx.EventManager().EmitEvent(sdk.NewEvent(
    types.EventTypeCall,
    sdk.NewAttribute(types.AttributeKeyContract, contractAddr.Hex()),
    sdk.NewAttribute(types.AttributeKeyRet, retHex),
))

// handle cosmos execute requests
requests := sdkCtx.Value(types.CONTEXT_KEY_EXECUTE_REQUESTS).(*[]types.ExecuteRequest)
if dispatchLogs, err := k.dispatchMessages(sdkCtx, *requests); err != nil {
    return nil, nil, err
} else {
    logs = append(logs, dispatchLogs...)
}

return retBz, logs, nil`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "Geth EVM이 precompile을 포함한 호출 단계를 실행한다." },
      { lines: [9, 16], color: "rose", note: "REVERT나 EVM 오류면 StateDB Commit과 Cosmos dispatch로 가지 않는다." },
      { lines: [18, 22], color: "emerald", note: "성공한 snapshot의 후보 변경을 지금의 Cosmos 거래 context에 합친다." },
      { lines: [33, 40], color: "amber", note: "Precompile이 예약한 Cosmos 메시지는 EVM 호출이 성공한 뒤에 처리된다." },
    ],
  },
  "precompile-queue": {
    path: "minievm/x/evm/precompiles/cosmos/contract.go",
    lang: "go",
    highlight: [1, 45],
    desc: "execute_cosmos — read-only·dispatch·signer·gas 조건을 검사한 뒤 ExecuteRequest를 queue에 넣는다.",
    code: `case METHOD_EXECUTE_COSMOS, METHOD_EXECUTE_COSMOS_WITH_OPTIONS:
    if readOnly {
        return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrNonReadOnlyMethod.Wrap(method.Name)
    }

    if e.stateDB.EVM().GetDisallowCosmosDispatch() {
        return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrExecuteCosmosDisabled.Wrap(method.Name)
    }

    ctx.GasMeter().ConsumeGas(EXECUTE_COSMOS_GAS, "execute_cosmos")

    var executeCosmosArguments ExecuteCosmos
    if method.Name == METHOD_EXECUTE_COSMOS {
        if err := method.Inputs.Copy(&executeCosmosArguments, args); err != nil {
            return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrPrecompileFailed.Wrap(err.Error())
        }
    } else {
        var withOptions ExecuteCosmosWithOptions
        if err := method.Inputs.Copy(&withOptions, args); err != nil {
            return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrPrecompileFailed.Wrap(err.Error())
        }
        executeCosmosArguments = withOptions.ToExecuteCosmos()
    }

    var sdkMsg sdk.Msg
    if err := e.cdc.UnmarshalInterfaceJSON([]byte(executeCosmosArguments.Msg), &sdkMsg); err != nil {
        return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrPrecompileFailed.Wrap(err.Error())
    }

    signers, _, err := e.cdc.GetMsgV1Signers(sdkMsg)
    if err != nil {
        return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrPrecompileFailed.Wrap(err.Error())
    }
    callerAddr, err := e.originAddress(ctx, caller.Bytes())
    if err != nil {
        return nil, ctx.GasMeter().GasConsumedToLimit(), types.ErrPrecompileFailed.Wrap(err.Error())
    }
    for _, signer := range signers {
        if !bytes.Equal(callerAddr, signer) {
            return nil, ctx.GasMeter().GasConsumedToLimit(), sdkerrors.ErrUnauthorized
        }
    }

    ctx.GasMeter().ConsumeGas(executeCosmosArguments.GasLimit, "pre-charge execute cosmos gas")
    messages := ctx.Value(types.CONTEXT_KEY_EXECUTE_REQUESTS).(*[]types.ExecuteRequest)
    *messages = append(*messages, types.ExecuteRequest{
        Caller: caller, Msg: sdkMsg,
        AllowFailure: executeCosmosArguments.Options.AllowFailure,
        CallbackId: executeCosmosArguments.Options.CallbackId,
        GasLimit: executeCosmosArguments.GasLimit,
    })`,
    annotations: [
      { lines: [1, 10], color: "sky", note: "STATICCALL이나 dispatch를 꺼 둔 context에서는 상태를 바꾸는 요청을 막는다." },
      { lines: [12, 28], color: "emerald", note: "ABI 인자에 담긴 JSON을 실제 sdk.Msg로 해석한다." },
      { lines: [30, 41], color: "amber", note: "요청 메시지의 signer가 precompile을 부른 쪽(caller)과 같은지 확인한다." },
      { lines: [43, 50], color: "rose", note: "keeper를 곧바로 부르지 않고 gas와 실패 정책을 담은 요청을 queue에 넣는다." },
    ],
  },
  "state-snapshot": {
    path: "minievm/x/evm/state/snapshot.go",
    lang: "go",
    highlight: [1, 27],
    desc: "Snapshot — EVM 호출 단계마다 CacheContext와 별도의 ExecuteRequest queue를 만들고 성공한 snapshot만 parent에 합친다.",
    code: `func NewSnapshot(ctx Context) *Snapshot {
    ctx.Context = ctx.Context.
        WithValue(
            types.CONTEXT_KEY_PARENT_EXECUTE_REQUESTS,
            ctx.Context.Value(types.CONTEXT_KEY_EXECUTE_REQUESTS)).
        WithValue(types.CONTEXT_KEY_EXECUTE_REQUESTS, &[]types.ExecuteRequest{})

    cacheCtx, commit := ctx.CacheContext()
    return &Snapshot{
        ctx:    cacheCtx,
        commit: commit,
    }
}

func (s *Snapshot) Commit() {
    parentExecuteRequests := s.ctx.Value(
        types.CONTEXT_KEY_PARENT_EXECUTE_REQUESTS,
    ).(*[]types.ExecuteRequest)
    executeRequests := s.ctx.Value(
        types.CONTEXT_KEY_EXECUTE_REQUESTS,
    ).(*[]types.ExecuteRequest)
    *parentExecuteRequests = append(*parentExecuteRequests, *executeRequests...)

    s.commit()
}`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "안쪽 호출에서 만든 Cosmos 요청을 parent queue와 나눠 둔다." },
      { lines: [8, 12], color: "amber", note: "Cosmos CacheContext가 호출 단계의 후보 상태를 따로 떼어 둔다." },
      { lines: [15, 24], color: "emerald", note: "성공한 snapshot만 요청과 상태를 parent에 합친다." },
    ],
  },
  "dispatch-message": {
    path: "minievm/x/evm/keeper/context.go",
    lang: "go",
    highlight: [1, 60],
    desc: "dispatchMessage — 예약한 sdk.Msg를 별도의 CacheContext에서 실행하고 성공한 하위 메시지만 commit한다.",
    code: `func (k Keeper) dispatchMessage(
    parentCtx sdk.Context, request types.ExecuteRequest,
) (logs types.Logs, err error) {
    msg := request.Msg
    caller := request.Caller
    allowFailure := request.AllowFailure
    callbackId := request.CallbackId

    ctx, commit := parentCtx.CacheContext()
    ctx = ctx.WithGasMeter(storetypes.NewGasMeter(request.GasLimit))
    defer func() {
        if r := recover(); r != nil {
            switch r.(type) {
            case storetypes.ErrorOutOfGas:
                panic(r)
            default:
                err = fmt.Errorf("panic: %v", r)
            }
        }

        success := err == nil
        parentCtx.GasMeter().RefundGas(ctx.GasMeter().GasRemaining(), "refund gas from submsg")
        if !success {
            if !allowFailure {
                return
            }
        } else {
            commit()
        }

        err = nil
        if callbackId > 0 {
            var inputBz []byte
            inputBz, err = k.cosmosCallbackABI.Pack("callback", callbackId, success)
            if err != nil {
                return
            }

            var callbackLogs types.Logs
            _, callbackLogs, err = k.EVMCall(parentCtx, caller, caller, inputBz, nil, nil, nil)
            if err != nil {
                return
            }

            logs = append(logs, callbackLogs...)
        }
    }()

    handler := k.msgRouter.Handler(msg)
    if handler == nil {
        err = types.ErrNotSupportedCosmosMessage
        return
    }
    res, err := handler(ctx, msg)
    if err != nil {
        return
    }
    ctx.EventManager().EmitEvents(res.GetEvents())
    return
}`,
    annotations: [
      { lines: [9, 10], color: "sky", note: "Cosmos 하위 메시지마다 독립된 상태와 gas meter를 준다." },
      { lines: [21, 29], color: "emerald", note: "성공할 때만 임시 사본을 parent 거래 context에 쓴다." },
      { lines: [31, 47], color: "amber", note: "옵션에 callback이 있으면 성공 여부를 EVM에 다시 알린다." },
      { lines: [50, 60], color: "rose", note: "실제 Cosmos 모듈 처리기는 queue에 넣은 뒤 이 지점에서 실행된다." },
    ],
  },
};
