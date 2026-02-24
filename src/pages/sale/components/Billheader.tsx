import * as React from "react";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Label } from "../../../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { Calendar } from "../../../components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../components/ui/popover";
import { cn } from "@/lib/utils";

function Billheader() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2024, 11, 10)); // Default to 10-12-2024

  return (
    <div className="space-y-6">
      {/* Sale Entry Button */}
      <div>
        <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white rounded-lg flex items-center gap-2 h-10 px-4">
          <div className="bg-white/20 p-1 rounded-full">
            <Plus className="h-4 w-4" />
          </div>
          Sale Entry
        </Button>
      </div>

      {/* Bill Details Card */}
      <div className="bg-white p-6 pb-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-col gap-6">

          {/* Top Row: Bill No */}
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-10">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">Bill No :</Label>
              <span className="text-2xl font-black text-gray-800 tracking-tight">A011781</span>
            </div>
          </div>

          {/* Main Grid: 3 Rows of balanced content */}
          <div className="grid grid-cols-[1fr_1fr_auto] gap-x-12 gap-y-5">

            {/* Row 1: P Mob No, P Name, Pay Type */}
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">P Mob No. :</Label>
              <Input className="h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] flex-1 text-gray-700 font-medium" defaultValue="9438958766" />
            </div>
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">P Name :</Label>
              <Input className="h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] flex-1 text-gray-700 font-medium" defaultValue="Sujata Nayak" />
            </div>
            <div className="flex items-center gap-4 min-w-[300px]">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">Pay Type :</Label>
              <RadioGroup defaultValue="cash" className="flex flex-row gap-6">
                <div className="flex items-center space-x-2.5">
                  <RadioGroupItem value="cash" id="cash" className="border-[#F98C8E] text-[#F98C8E] data-[state=checked]:bg-[#F98C8E] data-[state=checked]:border-[#F98C8E]" />
                  <Label htmlFor="cash" className="text-gray-600 font-semibold cursor-pointer">Cash</Label>
                </div>
                <div className="flex items-center space-x-2.5">
                  <RadioGroupItem value="credit" id="credit" className="border-gray-300 text-[#F98C8E] data-[state=checked]:bg-[#F98C8E] data-[state=checked]:border-[#F98C8E]" />
                  <Label htmlFor="credit" className="text-gray-600 font-semibold cursor-pointer">Credit</Label>
                </div>
                <div className="flex items-center space-x-2.5">
                  <RadioGroupItem value="card" id="card" className="border-gray-300 text-[#F98C8E] data-[state=checked]:bg-[#F98C8E] data-[state=checked]:border-[#F98C8E]" />
                  <Label htmlFor="card" className="text-gray-600 font-semibold cursor-pointer">Card</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Row 2: P Address, Date, (empty for pay type alignment) */}
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">P Address :</Label>
              <Input className="h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] flex-1 text-gray-700 font-medium" defaultValue="Kalinga Nagar" />
            </div>
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">Date :</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "flex-1 justify-between text-left font-medium h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] hover:bg-white text-gray-700",
                      !date && "text-muted-foreground"
                    )}
                  >
                    {date ? format(date, "dd-MM-yyyy") : <span>Pick a date</span>}
                    <CalendarIcon className="h-5 w-5 text-[#00B4A5]" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div></div>

            {/* Row 3: Dr Name, Reg. No., (empty for pay type alignment) */}
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">Dr Name :</Label>
              <Input className="h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] flex-1 text-gray-700 font-medium" defaultValue="R.K Nath" />
            </div>
            <div className="flex items-center gap-4">
              <Label className="text-[#00B4A5] font-bold text-sm min-w-20">Reg. No. :</Label>
              <Input className="h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] flex-1 text-gray-700 font-medium" defaultValue="86553454" />
            </div>
            <div></div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Billheader;
