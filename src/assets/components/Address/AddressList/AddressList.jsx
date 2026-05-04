export default function AddressList({ addresses, onSelect }) {
  return (
    <div>
      <h3>Addresses</h3>
      {addresses.map((a) => (
        <div key={a.id} onClick={() => onSelect(a)}>
          <p>{a.street} {a.houseNumber}</p>
          <p>{a.city}, {a.state}</p>
        </div>
      ))}
    </div>
  );
}