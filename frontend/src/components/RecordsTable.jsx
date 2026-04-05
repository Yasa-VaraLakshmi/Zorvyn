import { motion } from 'framer-motion';
import { Edit, Trash2 } from 'lucide-react';

const RecordsTable = ({ records, onEdit, onDelete, readonly }) => (
  <div className="overflow-x-auto glass rounded-2xl border border-white/5">
    <table className="table table-zebra-zebra w-full">
      <thead>
        <tr className="text-white/70">
          <th>Date</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Notes</th>
          <th>Created By</th>
          {!readonly && <th></th>}
        </tr>
      </thead>
      <tbody>
        {records.map((record) => (
          <motion.tr key={record.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <td>{new Date(record.date).toLocaleDateString()}</td>
            <td>{record.category}</td>
            <td>
              <div className={`badge ${record.type === 'income' ? 'badge-success' : 'badge-warning'}`}>
                {record.type}
              </div>
            </td>
            <td className="font-semibold">${record.amount.toFixed(2)}</td>
            <td>{record.notes}</td>
            <td>{record.creator?.name}</td>
            {!readonly && (
              <td className="flex gap-2">
                <button className="btn btn-ghost btn-sm" onClick={() => onEdit(record)}>
                  <Edit size={16} />
                </button>
                <button className="btn btn-ghost btn-sm text-error" onClick={() => onDelete(record.id)}>
                  <Trash2 size={16} />
                </button>
              </td>
            )}
          </motion.tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default RecordsTable;
