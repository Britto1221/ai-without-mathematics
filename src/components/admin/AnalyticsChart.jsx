import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function AnalyticsChart({ data }) {
  if (!data.length) return <p className="fine-print">No chart data for the selected range.</p>;
  return (
    <div className="chart-card" aria-label="Daily analytics chart">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
          <XAxis dataKey="date" stroke="var(--color-muted)" />
          <YAxis allowDecimals={false} stroke="var(--color-muted)" />
          <Tooltip contentStyle={{ background: 'var(--color-glass-strong)', border: '1px solid var(--color-line)', borderRadius: 8 }} />
          <Legend />
          <Bar dataKey="page_view" name="Page views" fill="var(--color-blue)" />
          <Bar dataKey="platform_purchase_click" name="Purchase clicks" fill="var(--color-accent)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
