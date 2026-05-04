import { useEffect, useState } from "react";
import { getAddresses } from "../api/userApi";
import AddAddressForm from "../components/AddAddressForm";
import AddressList from "../components/AddressList";
import UpdateAddressForm from "../components/UpdateAddressForm";

export default function AddressPage() {
  const [addresses, setAddresses] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadAddresses = async () => {
    const res = await getAddresses();
    setAddresses(res.data);
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  return (
    <div>
      <AddAddressForm onSuccess={loadAddresses} />
      <AddressList addresses={addresses} onSelect={setSelected} />
      <UpdateAddressForm address={selected} onUpdated={loadAddresses} />
    </div>
  );
}