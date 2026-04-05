import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, color = 'primary', subtitle }) => {
  const colorClass =
    color === 'success'
      ? 'bg-green-500/10 text-green-400'
      : color === 'warning'
      ? 'bg-amber-500/10 text-amber-300'
      : 'bg-sky-500/10 text-sky-300';

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-2xl p-4 border border-white/5"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">{title}</p>
          <h3 className="text-2xl font-semibold text-white mt-1">{value}</h3>
          {subtitle && <p className="text-xs text-white/40 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-xl ${colorClass}`}>{icon}</div>
      </div>
    </motion.div>
  );
};

export default StatCard;
