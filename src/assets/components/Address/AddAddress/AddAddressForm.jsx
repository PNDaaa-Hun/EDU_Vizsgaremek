import { useState } from "react";
import { addAddress } from "../api/userApi";

export default function AddAddressForm({ onSuccess }) {
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    houseNumber: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addAddress(form);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Address</h3>
      <input name="street" placeholder="Street" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="state" placeholder="State" onChange={handleChange} />
      <input name="zipCode" placeholder="Zip Code" onChange={handleChange} />
      <input name="houseNumber" placeholder="House Number" onChange={handleChange} />
      <button type="submit">Add</button>
    </form>
  );
}