import { useEffect, useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRecordsStore } from '../store/recordsStore';
import { useAuthStore } from '../store/authStore';
import { isAdmin } from '../utils/roles';
import RecordsTable from '../components/RecordsTable';
import RecordsFilters from '../components/RecordsFilters';
import RecordModal from '../components/RecordModal';

const RecordsPage = () => {
  const { records, fetch, filters, setFilters, resetFilters, pagination, summary, loading } =
    useRecordsStore();
  const { user } = useAuthStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);

  useEffect(() => {
    fetch();
  }, [filters.page, filters.sort, filters.search, filters.type, filters.category, filters.startDate, filters.endDate]);

  const handleSave = async (payload) => {
    if (editRecord) {
      await useRecordsStore.getState().edit(editRecord.id, payload);
    } else {
      await useRecordsStore.getState().add(payload);
    }
    setModalOpen(false);
    setEditRecord(null);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this record?')) {
      await useRecordsStore.getState().remove(id);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Records</h2>
          <p className="text-sm text-white/50">Advanced filters & console</p>
        </div>
        {isAdmin(user) && (
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={16} /> Add
          </button>
        )}
      </div>

      <RecordsFilters
        filters={filters}
        onChange={(vals) => setFilters({ ...filters, ...vals })}
        onReset={resetFilters}
      />

      <div className="grid md:grid-cols-3 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-3 rounded-xl"
        >
          <p className="text-xs text-white/50">Filtered Income</p>
          <p className="text-xl font-semibold text-success">${summary.filteredIncome.toFixed(2)}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-3 rounded-xl">
          <p className="text-xs text-white/50">Filtered Expense</p>
          <p className="text-xl font-semibold text-warning">${summary.filteredExpense.toFixed(2)}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-3 rounded-xl">
          <p className="text-xs text-white/50">Count</p>
          <p className="text-xl font-semibold">{summary.count}</p>
        </motion.div>
      </div>

      {loading ? (
        <div className="loading loading-spinner text-primary"></div>
      ) : (
        <RecordsTable
          records={records}
          onEdit={(rec) => {
            setEditRecord(rec);
            setModalOpen(true);
          }}
          onDelete={handleDelete}
          readonly={!isAdmin(user)}
        />
      )}

      <div className="flex justify-between items-center text-sm text-white/60">
        <div>
          Page {pagination.page} / {pagination.pages}
        </div>
        <div className="join">
          <button
            className="btn btn-sm join-item"
            disabled={pagination.page <= 1}
            onClick={() => setFilters({ ...filters, page: pagination.page - 1 })}
          >
            Prev
          </button>
          <button
            className="btn btn-sm join-item"
            disabled={pagination.page >= pagination.pages}
            onClick={() => setFilters({ ...filters, page: pagination.page + 1 })}
          >
            Next
          </button>
        </div>
      </div>

      <RecordModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditRecord(null);
        }}
        onSave={handleSave}
        initial={editRecord}
      />
    </div>
  );
};

export default RecordsPage;
