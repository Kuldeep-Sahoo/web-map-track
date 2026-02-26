import { BillModifyTabs } from "./components/BillModifyTabs";

export default function Modifications() {
  return (
    <div className="p-6">
      <BillModifyTabs
        onChange={(value) => {
          console.log("Selected Tab:", value);
        }}
      />
    </div>
  );
}
