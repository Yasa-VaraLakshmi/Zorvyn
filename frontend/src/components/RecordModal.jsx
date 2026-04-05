import { useState, useEffect } from 'react';

const RecordModal = ({ open, onClose, onSave, initial }) => {
  const [form, setForm] = useState({
    amount: '',
    type: 'income',
    category: '',
    date: '',
    notes: ''
  });

  useEffect(() => {
    if (initial) {
      setForm({
        amount: initial.amount,
        type: initial.type,
        category: initial.category,
        date: initial.date?.split('T')[0],
        notes: initial.notes || ''
      });
    } else {
      setForm({ amount: '', type: 'income', category: '', date: '', notes: '' });
    }
  }, [initial, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <dialog className={`modal ${open ? 'modal-open' : ''}`}>
      <div className="modal-box bg-base-200">
        <h3 className="font-bold text-lg mb-4">{initial ? 'Edit Record' : 'Add Record'}</h3>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            type="number"
            step="0.01"
            className="input input-bordered w-full"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <select
            className="select select-bordered w-full"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <input
            type="text"
            className="input input-bordered w-full"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />
          <input
            type="date"
            className="input input-bordered w-full"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <div className="modal-action">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default RecordModal;
