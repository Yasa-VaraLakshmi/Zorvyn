import { useEffect } from 'react';
import { Wallet, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import StatCard from '../components/StatCard';
import CategoryPie from '../components/CategoryPie';
import MonthlyBar from '../components/MonthlyBar';

const DashboardPage = () => {
  const { summary, load, loading } = useDashboardStore();

  useEffect(() => {
    load();
  }, [load]);

  if (loading || !summary) return <div className="loading loading-spinner text-primary"></div>;

  const categoryData = summary.categoryTotals.map((c) => ({
    category: `${c.category} (${c.type})`,
    amount: c.amount
  }));

  const monthlyData = summary.monthlyTotals.map((m) => ({
    month: m.month,
    income: m.income,
    expense: m.expense
  }));

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard
          title="Total Income"
          value={`$${summary.totalIncome.toFixed(2)}`}
          icon={<ArrowUpCircle />}
          color="success"
        />
        <StatCard
          title="Total Expense"
          value={`$${summary.totalExpense.toFixed(2)}`}
          icon={<ArrowDownCircle />}
          color="warning"
        />
        <StatCard
          title="Net Balance"
          value={`$${summary.netBalance.toFixed(2)}`}
          icon={<Wallet />}
          color="primary"
          subtitle="Income - Expense"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-4 border border-white/5">
          <h3 className="font-semibold mb-2">Category Split</h3>
          <CategoryPie data={categoryData} />
        </div>
        <div className="glass rounded-2xl p-4 border border-white/5">
          <h3 className="font-semibold mb-2">Monthly Trend</h3>
          <MonthlyBar data={monthlyData} />
        </div>
      </div>

      <div className="glass rounded-2xl p-4 border border-white/5">
        <h3 className="font-semibold mb-3">Recent Transactions</h3>
        <div className="space-y-2">
          {summary.lastTransactions.map((txn) => (
            <div key={txn.id} className="flex items-center justify-between p-3 rounded-xl bg-base-100/50">
              <div>
                <p className="font-medium">{txn.category}</p>
                <p className="text-xs text-white/50">
                  {txn.type} • {new Date(txn.date).toLocaleDateString()} • {txn.creator?.name}
                </p>
              </div>
              <p className={txn.type === 'income' ? 'text-success font-semibold' : 'text-warning font-semibold'}>
                {txn.type === 'income' ? '+' : '-'}${txn.amount.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
