import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const colors = ['#0ea5e9', '#10b981', '#f97316', '#a855f7', '#f43f5e', '#22d3ee'];

const CategoryPie = ({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <PieChart>
      <Pie data={data} dataKey="amount" nameKey="category" cx="50%" cy="50%" outerRadius={90} label>
        {data.map((entry, index) => (
          <Cell key={entry.category + index} fill={colors[index % colors.length]} />
        ))}
      </Pie>
      <Legend />
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
);

export default CategoryPie;
