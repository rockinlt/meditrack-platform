const Inventory = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">Pharmacy & Supply Stock</h1>
    <div className="overflow-hidden bg-white border rounded-xl shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b">
          <tr className="text-xs uppercase text-slate-500 font-bold">
            <th className="p-4">Item Name</th>
            <th className="p-4">Category</th>
            <th className="p-4">Stock Level</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {[
            { name: 'Insulin Pen', cat: 'Prescription', qty: '14 Units', status: 'Low' },
            { name: 'Surgical Masks', cat: 'General', qty: '1,200 Units', status: 'Optimal' },
            { name: 'Adrenaline', cat: 'Emergency', qty: '2 Units', status: 'Critical' }
          ].map((item, i) => (
            <tr key={i} className="text-sm">
              <td className="p-4 font-bold">{item.name}</td>
              <td className="p-4 text-slate-500">{item.cat}</td>
              <td className="p-4">{item.qty}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                  item.status === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                }`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default Inventory;