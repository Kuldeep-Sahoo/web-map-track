function TotalBilling() {
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Left Side: Title */}
                <div className="flex items-center">
                    <h2 className="text-2xl font-black text-[#F98C8E] tracking-tighter uppercase italic">
                        TOTAL BILLING
                    </h2>
                </div>

                {/* Right Side: Metrics */}
                <div className="flex flex-1 items-center justify-around w-full">

                    <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-gray-500 uppercase">Total Items</span>
                        <span className="text-xl font-bold text-gray-800">7</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-gray-500 uppercase">Total Qty</span>
                        <span className="text-xl font-bold text-gray-800">13</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-gray-500 uppercase">M.R.P. Value</span>
                        <span className="text-xl font-bold text-gray-800">1420.00</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-gray-500 uppercase">Discount</span>
                        <span className="text-xl font-bold text-gray-800">220.00</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-gray-500 uppercase">Invoice Value</span>
                        <span className="text-xl font-bold text-gray-800">1200.00</span>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default TotalBilling;
