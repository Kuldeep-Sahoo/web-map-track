import PurchaseSummery from "./purchase-summery";
import SaleSummery from "./sale-summery";
import ModificationsUI from "./modifications";

const Page = ({ name }: { name: string }) => (
    <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold text-gray-800">{name}</h1>
        <div className="p-8 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
            Content for {name}
        </div>
    </div>
);


//as for now i have not designed the pages so for dummy iam creating a page and component to show or identityfy the perticular page .please dont remove this
export const Dashboard = () => <Page name="Dashboard" />;

export const Purchase = () => <Page name="Purchase" />;
export const DayBook = () => <Page name="Day Book" />;
export const Modifications = () => <ModificationsUI />;
export const SaleSummary = () => <SaleSummery/>
export const PurchaseSummary = () => <PurchaseSummery />;
export const LedgerAccount = () => <Page name="Ledger Account" />;
export const Status = () => <Page name="Status" />;
export const BillTagging = () => <Page name="Bill Tagging" />;
export const Analysis = () => <Page name="Analysis" />;
export const Reports = () => <Page name="Reports" />;
