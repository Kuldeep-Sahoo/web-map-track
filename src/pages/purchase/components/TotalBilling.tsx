import { Button } from "@/components/ui/button";

interface TotalBillingProps {
    totalItems: number;
    totalQty: number;
    mrpValue: string;
    discount: string;
    invoiceValue: string;
    onSubmit?: () => void;
}

export function TotalBilling({
    totalItems,
    totalQty,
    mrpValue,
    discount,
    invoiceValue,
    onSubmit,
}: TotalBillingProps) {
    return (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
            <div className="flex items-center gap-12">
                <h2 className="text-pink-500 font-extrabold italic text-xl tracking-tight uppercase">
                    TOTAL BILLING
                </h2>

                <div className="flex gap-8">
                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-[10px] font-medium uppercase mb-1">Total Items</span>
                        <span className="text-gray-700 font-bold text-lg">{totalItems}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-[10px] font-medium uppercase mb-1">Total Qty</span>
                        <span className="text-gray-700 font-bold text-lg">{totalQty}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-[10px] font-medium uppercase mb-1">M.R.P. Value</span>
                        <span className="text-gray-700 font-bold text-lg">{parseFloat(mrpValue).toFixed(2)}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-[10px] font-medium uppercase mb-1">Discount</span>
                        <span className="text-gray-700 font-bold text-lg">{parseFloat(discount).toFixed(2)}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-[10px] font-medium uppercase mb-1">Invoice Value</span>
                        <span className="text-[#00B4A5] font-black text-2xl relative">
                            {parseFloat(invoiceValue).toFixed(2)}
                            <div className="absolute -bottom-1 left-0 w-full h-1 bg-[#00B4A5] opacity-30 rounded-full"></div>
                        </span>
                    </div>
                </div>
            </div>

            <Button
                onClick={onSubmit}
                className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white px-10 py-6 rounded-lg font-bold text-lg shadow-lg shadow-teal-500/20"
            >
                Submit
            </Button>
        </div>
    );
}
