import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const MonthlyBar = ({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={data}>
      <XAxis dataKey="month" stroke="#94a3b8" />
      <YAxis stroke="#94a3b8" />
      <Tooltip />
      <Legend />
      <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} />
      <Bar dataKey="expense" fill="#f97316" radius={[6, 6, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
);

export default MonthlyBar;
