import {useState} from 'react';
import type { NodeMetadata } from './CreateWorkFlow';
import type { NodeKind } from "./CreateWorkFlow";
import type { PriceTriggerMetadata } from 'common/types';
import { Button } from "@/components/ui/button";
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
import type { TimerNodeMetadata } from 'common/types';
import { Input } from '@/components/ui/input';
import { SUPPORT_ASSETS } from 'common/types';




const SUPPORT_TRIGGER = [
    {
        id: "timer",
        title: 'Timer',
        description: "Run this trigger every x seconds/minutes"
    },
    {
        id: "price-trigger",
        title: "Price trigger",
        description: "Run whenever the price goes above or below the certain number for the asset"
    }
];

export const TriggerSheet = ({
  onSelect
} : {onSelect: (kind: NodeKind, metadata: NodeMetadata) => void }) => {
    const [metadata, setMetadata] = useState<PriceTriggerMetadata | TimerNodeMetadata>({
      time : 3600
    })
    const [selectedTrigger, setSelectedTrigger] = useState(SUPPORT_TRIGGER[0].id)
    return (
     <Sheet open={true}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select what type of trigger you need
            <Select value={selectedTrigger} onValueChange={(value) => setSelectedTrigger(value)}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Triggers" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    {SUPPORT_TRIGGER.map(({id,title}) => <>
                    {/* <SelectLabel>{description}</SelectLabel> */}
                    <SelectItem key={id} value={id}>{title}</SelectItem>
                    </> )}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {selectedTrigger === "timer" && <div>
              <div className='pt-4'>
                Number of seconds after which to run the timer
              </div>
              <Input type='text' value={metadata.time} onChange={(e) => setMetadata(m => ({...m, time: Number(e.target.value)}))}></Input>
              </div>}
            {selectedTrigger === "price-trigger" && <div>
              Price: 
              <Input type='text' onChange={(e) => setMetadata(m => ({...m, price: Number(e.target.value)}))}></Input>
              Asset: 
              <Select value={metadata.asset} onValueChange={(value) => setMetadata(matadata  => ({
                ...matadata,
                asset: value
              }))}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Assets" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    {SUPPORT_ASSETS.map((id) => <>
                    <SelectItem key={id} value={id}>{id}</SelectItem>
                    </> )}
                    </SelectGroup>
                </SelectContent>
              </Select>
              </div>}    
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button onClick={() => {
            onSelect(
              selectedTrigger,
              metadata
            )
          }} type="submit">Create Trigger</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}