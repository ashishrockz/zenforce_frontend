"use client";

import {
  ResponsiveContainer,
  LineChart,
  BarChart,
  AreaChart,
  Line,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Card, cn } from "@heroui/react";

export interface ChartSeries {
  key: string;
  label: string;
  color?: string;
}

interface MetricChartProps {
  title?: string;
  subtitle?: string;
  data: Record<string, unknown>[];
  xKey: string;
  series: ChartSeries[];
  type?: "line" | "bar" | "area";
  height?: number;
  className?: string;
  showLegend?: boolean;
}

const DEFAULT_COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6"];

export function MetricChart({
  title,
  subtitle,
  data,
  xKey,
  series,
  type = "line",
  height = 280,
  className,
  showLegend = true,
}: MetricChartProps) {
  const chartProps = {
    data,
    margin: { top: 4, right: 8, bottom: 4, left: 0 },
  };

  const commonAxisProps = {
    tick: { fontSize: 11, fill: "#6b7280" },
    axisLine: false,
    tickLine: false,
  };

  function renderSeries() {
    return series.map((s, i) => {
      const color = s.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length];
      if (type === "bar") {
        return <Bar key={s.key} dataKey={s.key} name={s.label} fill={color} radius={[3, 3, 0, 0]} />;
      }
      if (type === "area") {
        return (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={color}
            fill={color}
            fillOpacity={0.12}
            strokeWidth={2}
          />
        );
      }
      return (
        <Line
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.label}
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      );
    });
  }

  const ChartComponent = type === "bar" ? BarChart : type === "area" ? AreaChart : LineChart;

  return (
    <Card variant="default" className={cn("min-w-0", className)}>
      {(title || subtitle) && (
        <Card.Header>
          {title && <Card.Title>{title}</Card.Title>}
          {subtitle && <Card.Description>{subtitle}</Card.Description>}
        </Card.Header>
      )}
      <Card.Content className="pt-0 pb-4 pr-4">
        <ResponsiveContainer width="100%" height={height}>
          <ChartComponent {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey={xKey} {...commonAxisProps} />
            <YAxis {...commonAxisProps} width={36} />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 8,
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
            {renderSeries()}
          </ChartComponent>
        </ResponsiveContainer>
      </Card.Content>
    </Card>
  );
}
