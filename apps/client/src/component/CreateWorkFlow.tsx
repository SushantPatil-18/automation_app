import {
  ReactFlow,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useCallback, useState } from 'react';
import { TriggerSheet } from './TriggerSheet';
import { PriceTrigger } from '@/Nodes/triggers/PriceTrigger';
import { Timer } from '../Nodes/triggers/Timer';
import type { TimerNodeMetadata } from 'common/types';
import type { PriceTriggerMetadata } from 'common/types';
import { type TradingMetadata } from 'common/types';
import { Binance } from '@/Nodes/actions/Binance';
import {ActionSheet} from "./ActionSheet";
import { DeltaExchange } from '@/Nodes/actions/DeltaExchange';

export type NodeKind = "price-trigger" | "timer" | "binance" | "delta-exchage";

export type NodeMetadata = TimerNodeMetadata | PriceTriggerMetadata | TradingMetadata;

const NodeType = {
  "price-trigger": PriceTrigger,
  "timer": Timer,
  "binance" : Binance,
  "delta-exchange" : DeltaExchange
}

const CreateWorkFlow = () => {

  interface NodeType {
    type: NodeKind,
    data: {
      kind: "action" | "trigger",
      metadata: NodeMetadata,
    },
    id: string,
    position: { x: number, y: number }
  }

  interface Edge {
    id: string,
    source: string,
    target: string
  }
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectAction, setSelectAction] = useState<{
    position:{
      x: number,
      y: number
    },
    startingNodeId: string;
  } | null>(null)

  const onNodesChange = useCallback(
    (changes: any) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  const POSITION_OFFSET = 50;
  const onConnectEnd = useCallback((params, connectionInfo) => {
    if(!connectionInfo.isValid){
      setSelectAction({
        position: {
          x: connectionInfo.from.x + POSITION_OFFSET,
          y: connectionInfo.from.y + POSITION_OFFSET
        },
        startingNodeId: connectionInfo.fromNode.id
      })
      console.log(connectionInfo.fromNode.id);
      console.log(connectionInfo);
      console.log(connectionInfo.to);
    }
  },[])

  return (
    <div className='h-screen'>
      {!nodes.length && <TriggerSheet onSelect={(type, metadata) => {
        setNodes([
          ...nodes, {
            type,
            data: {
              kind: 'trigger',
              metadata
            },
            id: Math.random().toString(),
            position: { x: 0, y: 0 }
          }
        ])
      }} />}
      {selectAction && <ActionSheet onSelect={(type, metadata) => {
        let nodeId = Math.random().toString();
        setNodes([
          ...nodes, {
            type,
            data: {
              kind: 'action',
              metadata
            },
            id: nodeId,
            position: selectAction.position
          }
        ])
        setEdges([
          ...edges,{
            id: `${selectAction.startingNodeId}-${nodeId}`,
            source: selectAction.startingNodeId,
            target: nodeId
          }
        ])
        setSelectAction(null)
      }} />}
      <ReactFlow
        colorMode='light'
        nodes={nodes}
        edges={edges}
        nodeTypes={NodeType}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onConnectEnd={onConnectEnd}
        fitView
      >
      </ReactFlow>
    </div>
  );
}

export default CreateWorkFlow;