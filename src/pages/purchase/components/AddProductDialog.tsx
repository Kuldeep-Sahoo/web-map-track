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
import { Upload, Send } from "lucide-react";
import { useState, useRef } from "react";
import { useCreateProductMutation, useUploadFileMutation } from "@/redux/feature/product/productApi";
import { showToast } from "@/utils/toast";
import type { ProductRequest } from "@/redux/feature/product/productApi";

interface AddProductDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddProductDialog({
    open,
    onOpenChange,
}: AddProductDialogProps) {
    const [createProduct, { isLoading: isCreatingProduct }] = useCreateProductMutation();
    const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFileName, setSelectedFileName] = useState<string>("");

    const [formData, setFormData] = useState<ProductRequest>({
        ip_sku: "",
        ip_name: "",
        ip_generic_name: "",
        ip_description: "",
        ip_category: "",
        ip_hsn_code: "",
        ip_gst_percent: 0,
        ip_mrp: 0,
        ip_barcode: "",
        ip_is_batch_required: true,
        ip_is_expiry_required: true,
        ip_product_code: "",
        ip_manufacturer: "",
        ip_unit_of_measure: "",
        ip_pack_size: "",
        ip_image_url: "",
    });

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setSelectedFileName(file.name);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "ims/products");

        try {
            const uploadResult = await uploadFile(formData).unwrap() as any;
            if (uploadResult.success) {
                setFormData(prev => ({ ...prev, ip_image_url: uploadResult.data.key }));
                showToast.success("File uploaded successfully");
            }
        } catch (error) {
            showToast.error("Failed to upload file");
            console.error("Upload error:", error);
        }
    };

    const handleSubmit = async () => {
        // Validate required fields
        if (!formData.ip_name || !formData.ip_sku || !formData.ip_mrp) {
            showToast.error("Please fill in all required fields");
            return;
        }

        try {
            const result = await createProduct(formData).unwrap() as any;
            if (result.success) {
                showToast.success("Product created successfully");
                onOpenChange(false);
                // Reset form
                setFormData({
                    ip_sku: "",
                    ip_name: "",
                    ip_generic_name: "",
                    ip_description: "",
                    ip_category: "",
                    ip_hsn_code: "",
                    ip_gst_percent: 0,
                    ip_mrp: 0,
                    ip_barcode: "",
                    ip_is_batch_required: true,
                    ip_is_expiry_required: true,
                    ip_product_code: "",
                    ip_manufacturer: "",
                    ip_unit_of_measure: "",
                    ip_pack_size: "",
                    ip_image_url: "",
                });
                setSelectedFileName("");
                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }
            }
        } catch (error) {
            showToast.error("Failed to create product");
            console.error("Product creation error:", error);
        }
    };

    const handleInputChange = (field: keyof ProductRequest, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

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
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/jpg,image/png,image/avif"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                            <div 
                                className="flex items-center gap-3 border border-gray-200 rounded-full p-1 pr-6 bg-white cursor-pointer hover:bg-gray-50 transition-colors shadow-sm"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <div className="bg-[#FD8C8C] rounded-full p-2 flex items-center justify-center">
                                    <Upload className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-[#4B4B4B] font-bold text-sm tracking-tight">
                                    {selectedFileName || "Upload Img"}
                                </span>
                            </div>
                            <span className="text-gray-400 text-xs font-semibold uppercase">
                                JPEG/JPG/PNG/AVIF
                            </span>
                            {isUploadingFile && <span className="text-teal-600 text-xs">Uploading...</span>}
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-x-8 gap-y-4">
                        {/* Row 1 */}
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Name *
                            </label>
                            <Input
                                value={formData.ip_name}
                                onChange={(e) => handleInputChange("ip_name", e.target.value)}
                                placeholder="Enter product name"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Manufacturer
                            </label>
                            <Input
                                value={formData.ip_manufacturer}
                                onChange={(e) => handleInputChange("ip_manufacturer", e.target.value)}
                                placeholder="Enter manufacturer name"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Category
                            </label>
                            <Select value={formData.ip_category} onValueChange={(value) => handleInputChange("ip_category", value)}>
                                <SelectTrigger className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus:ring-teal-500/30 shadow-none">
                                    <SelectValue placeholder="Select Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="tablet">Tablet</SelectItem>
                                    <SelectItem value="capsule">Capsule</SelectItem>
                                    <SelectItem value="syrup">Syrup</SelectItem>
                                    <SelectItem value="injection">Injection</SelectItem>
                                    <SelectItem value="ointment">Ointment</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                SKU *
                            </label>
                            <Input
                                value={formData.ip_sku}
                                onChange={(e) => handleInputChange("ip_sku", e.target.value)}
                                placeholder="Enter SKU"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>

                        {/* Row 2 - Full Width */}
                        <div className="col-span-4 space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Description
                            </label>
                            <Textarea 
                                value={formData.ip_description}
                                onChange={(e) => handleInputChange("ip_description", e.target.value)}
                                placeholder="Enter product description"
                                className="min-h-[100px] rounded-xl border-gray-200 p-3 text-sm focus-visible:ring-teal-500/30 resize-none shadow-none" 
                            />
                        </div>

                        {/* Row 3 */}
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Generic Name
                            </label>
                            <Input
                                value={formData.ip_generic_name}
                                onChange={(e) => handleInputChange("ip_generic_name", e.target.value)}
                                placeholder="Enter generic name"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Barcode
                            </label>
                            <Input
                                value={formData.ip_barcode}
                                onChange={(e) => handleInputChange("ip_barcode", e.target.value)}
                                placeholder="Enter barcode"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Unit of Measure
                            </label>
                            <Input
                                value={formData.ip_unit_of_measure}
                                onChange={(e) => handleInputChange("ip_unit_of_measure", e.target.value)}
                                placeholder="e.g., tablets, ml, mg"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                HSN Code
                            </label>
                            <Input
                                value={formData.ip_hsn_code}
                                onChange={(e) => handleInputChange("ip_hsn_code", e.target.value)}
                                placeholder="Enter HSN code"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                Pack Size
                            </label>
                            <Input
                                value={formData.ip_pack_size}
                                onChange={(e) => handleInputChange("ip_pack_size", e.target.value)}
                                placeholder="e.g., 10s, 20s"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                GST %
                            </label>
                            <Input
                                type="number"
                                value={formData.ip_gst_percent}
                                onChange={(e) => handleInputChange("ip_gst_percent", parseFloat(e.target.value) || 0)}
                                placeholder="Enter GST percentage"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[#00B4A5] font-bold text-[13px] block">
                                MRP *
                            </label>
                            <Input
                                type="number"
                                value={formData.ip_mrp}
                                onChange={(e) => handleInputChange("ip_mrp", parseFloat(e.target.value) || 0)}
                                placeholder="Enter MRP"
                                className="w-full h-[38px] rounded-lg border-gray-200 text-sm focus-visible:ring-teal-500/30"
                            />
                        </div>
                    </div>

                    <div className="pt-4 pb-4">
                        <Button 
                            onClick={handleSubmit}
                            disabled={isCreatingProduct || isUploadingFile}
                            className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white h-[40px] px-8 rounded-lg text-sm font-bold flex items-center gap-3 shadow-sm"
                        >
                            <Send className="h-4 w-4" />
                            {isCreatingProduct ? "Creating Product..." : "List Product"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
