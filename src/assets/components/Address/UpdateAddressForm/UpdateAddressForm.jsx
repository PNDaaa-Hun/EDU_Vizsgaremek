import { useState } from "react";
import { updateAddress } from "../api/userApi";

export default function UpdateAddressForm({ address, onUpdated }) {
  const [form, setForm] = useState(address);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateAddress(address.id, form);
    onUpdated();
  };

  if (!address) return null;

  return (
    <form onSubmit={handleSubmit}>
      <h3>Update Address</h3>
      <input name="street" value={form.street} onChange={handleChange} />
      <input name="city" value={form.city} onChange={handleChange} />
      <input name="state" value={form.state} onChange={handleChange} />
      <input name="zipCode" value={form.zipCode} onChange={handleChange} />
      <input name="houseNumber" value={form.houseNumber} onChange={handleChange} />
      <button type="submit">Update</button>
    </form>
  );
}