const RecordsFilters = ({ filters, onChange, onReset }) => (
  <div className="glass rounded-2xl p-4 border border-white/5 grid md:grid-cols-3 lg:grid-cols-6 gap-3">
    <select
      className="select select-bordered bg-base-200/60"
      value={filters.type}
      onChange={(e) => onChange({ type: e.target.value })}
    >
      <option value="">Type</option>
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>
    <input
      type="text"
      className="input input-bordered bg-base-200/60"
      placeholder="Category"
      value={filters.category}
      onChange={(e) => onChange({ category: e.target.value })}
    />
    <input
      type="text"
      className="input input-bordered bg-base-200/60"
      placeholder="Search"
      value={filters.search}
      onChange={(e) => onChange({ search: e.target.value })}
    />
    <input
      type="date"
      className="input input-bordered bg-base-200/60"
      value={filters.startDate}
      onChange={(e) => onChange({ startDate: e.target.value })}
    />
    <input
      type="date"
      className="input input-bordered bg-base-200/60"
      value={filters.endDate}
      onChange={(e) => onChange({ endDate: e.target.value })}
    />
    <select
      className="select select-bordered bg-base-200/60"
      value={filters.sort}
      onChange={(e) => onChange({ sort: e.target.value })}
    >
      <option value="latest">Latest</option>
      <option value="oldest">Oldest</option>
      <option value="amount_high">Amount high</option>
      <option value="amount_low">Amount low</option>
    </select>
    <div className="col-span-full flex justify-end gap-2">
      <button className="btn btn-sm btn-outline" onClick={onReset}>
        Reset
      </button>
      <button className="btn btn-sm btn-primary" onClick={() => onChange({ page: 1 })}>
        Apply
      </button>
    </div>
  </div>
);

export default RecordsFilters;
