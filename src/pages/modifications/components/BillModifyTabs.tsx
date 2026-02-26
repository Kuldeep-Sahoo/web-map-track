"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Edit } from "lucide-react";
import SaleModify from "./SaleModify";
import PurchaseModify from "./PurchaseModify";

type BillTab = "sale" | "purchase";

interface BillModifyTabsProps {
  defaultValue?: BillTab;
  onChange?: (value: BillTab) => void;
}

export const BillModifyTabs: React.FC<BillModifyTabsProps> = ({
  defaultValue = "sale",
  onChange,
}) => {
  const handleChange = (value: string) => {
    if (value === "sale" || value === "purchase") {
      onChange?.(value);
    }
  };

  return (
    <Tabs
      defaultValue={defaultValue}
      onValueChange={handleChange}
      className="w-full"
    >
      {/* Tabs Header */}
      <TabsList className="bg-muted p-1 rounded-xl gap-3 w-fit">
        <TabsTrigger
          value="sale"
          className="border-2 border-[#03a4a9] flex items-center gap-2 rounded-lg px-5 py-4 data-[state=active]:bg-[#03a4a9] data-[state=active]:text-white"
        >
          <Edit className="h-4 w-4" />
          Sale Modify
        </TabsTrigger>

        <TabsTrigger
          value="purchase"
          className="border-2 border-[#03a4a9] flex items-center gap-2 rounded-lg px-5 py-4 data-[state=active]:bg-[#03a4a9] data-[state=active]:text-white"
        >
          <Edit className="h-4 w-4" />
          Purchase Modify
        </TabsTrigger>
      </TabsList>

      {/* Tabs Content */}
      <TabsContent value="sale" className="mt-6">
        <SaleModify />
      </TabsContent>

      <TabsContent value="purchase" className="mt-6">
        <PurchaseModify />
      </TabsContent>
    </Tabs>
  );
};
