import { ResponsiveContainer, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart as RePieChart, Pie, Cell, LineChart as ReLineChart, Line } from 'recharts';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-darkcard border border-white/10 p-4 rounded-xl shadow-2xl">
        <p className="text-white font-medium mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
            {entry.name}: <span className="font-bold">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const GroupComparisonChart = ({ data, dataKey1, dataKey2 }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="h-80 w-full"
  >
    <ResponsiveContainer width="100%" height="100%">
      <ReBarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
        <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
        <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff05' }} />
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        <Bar dataKey={dataKey1} fill="#6C63FF" radius={[4, 4, 0, 0]} animationDuration={1500} />
        <Bar dataKey={dataKey2} fill="#00C9FF" radius={[4, 4, 0, 0]} animationDuration={1500} delay={200} />
      </ReBarChart>
    </ResponsiveContainer>
  </motion.div>
);

export const DistributionPieChart = ({ data }) => {
  const COLORS = ['#6C63FF', '#00C9FF', '#FF6FD8', '#10B981'];
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-80 w-full flex items-center justify-center"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            animationDuration={1500}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </RePieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const TrendLineChart = ({ data }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: 0.3 }}
    className="h-80 w-full"
  >
    <ResponsiveContainer width="100%" height="100%">
      <ReLineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
        <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
        <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        <Line type="monotone" dataKey="accuracy" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981', strokeWidth: 2 }} activeDot={{ r: 6 }} animationDuration={2000} />
        <Line type="monotone" dataKey="fairness" stroke="#FF6FD8" strokeWidth={3} dot={{ r: 4, fill: '#FF6FD8', strokeWidth: 2 }} activeDot={{ r: 6 }} animationDuration={2000} delay={300} />
      </ReLineChart>
    </ResponsiveContainer>
  </motion.div>
);
