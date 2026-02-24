import Billheader from "./components/Billheader";
import SalesTable from "./components/SalesTable";
import TotalBilling from "./components/TotalBilling";

function Sale() {
  return (
    <div className="flex flex-col gap-6 max-w-350 mx-auto">
      <Billheader />
      <SalesTable />
      <TotalBilling
        Total_Items="8"
        Invoice_Value="123"
        Discount="10%"
        MRP_Value="12334"
        Total_Qty="123"
      />
    </div>
  );
}

export default Sale;
