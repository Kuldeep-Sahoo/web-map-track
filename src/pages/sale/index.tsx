import Billheader from "./components/Billheader";
import SalesTable from "./components/SalesTable";
import TotalBilling from "./components/TotalBilling";

function Sale() {
  return (
    <div className="flex flex-col gap-6 max-w-350 mx-auto">
      <Billheader />
      <SalesTable />
      <TotalBilling />
    </div>
  );
}

export default Sale;
