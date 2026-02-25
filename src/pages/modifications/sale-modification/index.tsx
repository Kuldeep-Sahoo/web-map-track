import { useSearchParams } from "react-router-dom";

const EditSale = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  return <div>Sale ID: {id}</div>;
};

export default EditSale;
