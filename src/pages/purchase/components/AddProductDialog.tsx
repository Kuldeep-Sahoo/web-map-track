import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Upload, Send, Calendar as CalendarIcon } from "lucide-react";

interface AddProductDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddProductDialog({
    open,
    onOpenChange,
}: AddProductDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl p-0 overflow-hidden border-none shadow-2xl rounded-2xl bg-white">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-xl font-bold text-gray-700">
                        Add Product
                    </DialogTitle>
                    <div className="h-0.5px bg-gray-100 w-full mt-4" />
                </DialogHeader>

                <div className="p-6 pt-0 space-y-4">
                    {/* Image Upload Section */}
                    <div className="flex items-center gap-6 py-1">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 border border-gray-200 rounded-full p-1 pr-6 bg-white cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
                                <div className="bg-[#FD8C8C] rounded-full p-2 flex items-center justify-center">
                                    <Upload className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-[#4B4B4B] font-bold text-sm tracking-tight">
                                    Upload Img
                                </span>
                            </div>
                            <span className="text-gray-400 text-xs font-semibold uppercase">
                                JPEG/JPG/PNG
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-x-8 gap-y-4">
                        {/* Row 1 */}
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Name
                            </label>
                            <Input
                                defaultValue="DOLOKIND PLUS"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Company Name
                            </label>
                            <Input
                                defaultValue="DOLOKIND PLUS"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Category
                            </label>
                            <Select defaultValue="tablet">
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="tablet">Tablet</SelectItem>
                                    <SelectItem value="capsule">Capsule</SelectItem>
                                    <SelectItem value="syrup">Syrup</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5" /> {/* Empty slot for alignment */}

                        {/* Row 2 - Full Width */}
                        <div className="col-span-4 space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Description
                            </label>
                            <Textarea className="min-h-[100px] rounded-xl border-gray-200 p-3 text-sm focus-visible:ring-teal-500/30 resize-none shadow-none" />
                        </div>

                        {/* Row 3 */}
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Batch
                            </label>
                            <Input
                                defaultValue="6477"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Expiry
                            </label>
                            <div className="relative">
                                <Input
                                    type="text"
                                    defaultValue="10-12-2024"
                                    className="w-full h-[38px] rounded-lg border-gray-200 pl-3 pr-10 text-sm focus-visible:ring-teal-500/30"
                                />
                                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#00B4A5] pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Unit
                            </label>
                            <Select defaultValue="tab">
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select Unit" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="tab">Tab.</SelectItem>
                                    <SelectItem value="strip">Strip</SelectItem>
                                    <SelectItem value="box">Box</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                HSN/SAC
                            </label>
                            <Select defaultValue="4554">
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select HSN" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="4554">4554: 12%</SelectItem>
                                    <SelectItem value="1234">1234: 18%</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Row 4 */}
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                HSN/SAC
                            </label>
                            <Select defaultValue="4554">
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select HSN" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="4554">4554: 12%</SelectItem>
                                    <SelectItem value="1234">1234: 18%</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Pack
                            </label>
                            <Select defaultValue="10s">
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select Pack" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10s">10'S</SelectItem>
                                    <SelectItem value="15s">15'S</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                P.Rate
                            </label>
                            <Input
                                defaultValue="100.00"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                M.R.P.
                            </label>
                            <Input
                                defaultValue="150.00"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                    </div>

                    <div className="pt-4 pb-4">
                        <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white h-[40px] px-8 rounded-lg text-sm font-bold flex items-center gap-3 shadow-sm">
                            <Send className="h-4 w-4" />
                            List Product
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
