import {useState} from 'react';
import type { NodeMetadata } from './CreateWorkFlow';
import type { NodeKind } from "./CreateWorkFlow";
import { Button } from "@/components/ui/button";
import { SUPPORT_ASSETS } from 'common/types';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import type { TradingMetadata } from 'common/types';

const SUPPORT_ACTIONS = [
    {
        id: "binance",
        title: 'Binance',
        description: "Place a trade on binance"
    },
    {
        id: "delta-exchange",
        title: "Delta exchange",
        description: "Place a trade on delta exchange"
    }
];

export const ActionSheet = ({
  onSelect
} : {onSelect: (kind: NodeKind, metadata: NodeMetadata) => void }) => {
    const [metadata, setMetadata] = useState<TradingMetadata | {}>({})
    const [selectedAction, setSelectedAction] = useState(SUPPORT_ACTIONS[0].id)
    return (
     <Sheet open={true}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Action</SheetTitle>
          <SheetDescription>
            Select what type of Action you need
            <Select value={selectedAction} onValueChange={(value) => setSelectedAction(value)}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Actions" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    {SUPPORT_ACTIONS.map(({id,title}) => <>
                    {/* <SelectLabel>{description}</SelectLabel> */}
                    <SelectItem key={id} value={id}>{title}</SelectItem>
                    </> )}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {(selectedAction === "binance" || selectedAction === "delta-exchange" )&& <div>
                <div className='pt-4'>
                    Type
                </div>
                <Select value={metadata?.type} onValueChange={(value) => setMetadata(matadata  => ({...matadata, type: value}))}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Assets" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value={"long"}>LONG</SelectItem>
                            <SelectItem value={"short"}>SHORT</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                
                <div>
                    Symbol
                </div>
                <Select value={metadata?.symbol} onValueChange={(value) => setMetadata(matadata  => ({...matadata, symbol: value}))}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Secect a symbol" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {SUPPORT_ASSETS.map(asset => <>
                                <SelectItem key={asset} value={asset}>{asset}</SelectItem>
                            </> )}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                
                <div className='pt-4'>
                    Qty
                </div>
                <Input type='text' value={metadata.qty} onChange={(e) => setMetadata(m => ({...m, qty: Number(e.target.value)}))}></Input>
                </div>}   
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button onClick={() => {
            onSelect(
            selectedAction,
              metadata
            )
          }} type="submit">Create Action</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}