import { Handle, Position } from "@xyflow/react"
import type { TradingMetadata } from "common/types"

export function DeltaExchange({data}:{
    data:{
        metadata: TradingMetadata
    },
    isConnectable: boolean
}){

    return(
        <div className="border p-4">
            DeltaExchange Trade
            <div>{data.metadata.type}</div>
            <div>{data.metadata.qty}</div>
            <div>{data.metadata.symbol}</div>
            <Handle type="source" position={Position.Right}></Handle>
            <Handle type="target" position={Position.Left}></Handle>
        </div>
    )
}