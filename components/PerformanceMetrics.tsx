
import React, { useState, useEffect, useMemo } from 'react';

const generateData = (count: number, min: number, max: number) => {
    return Array.from({ length: count }, () => Math.random() * (max - min) + min);
};

const LineChart: React.FC<{ data: number[], title: string, color: string, unit: string, height?: number }> = ({ data, title, color, unit, height = 120 }) => {
    const svgWidth = 400;
    const padding = 20;

    const maxValue = Math.max(...data, 1);
    const points = data
        .map((p, i) => {
            const x = (i / (data.length - 1)) * (svgWidth - padding * 2) + padding;
            const y = height - padding - (p / maxValue) * (height - padding * 2);
            return `${x},${y}`;
        })
        .join(' ');
    
    const latestValue = data[data.length - 1]?.toFixed(0) || 0;

    return (
        <div>
            <div className="flex justify-between items-baseline mb-1">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300">{title}</h4>
                <span className={`font-bold text-lg text-${color}-500`}>{latestValue}{unit}</span>
            </div>
            <svg viewBox={`0 0 ${svgWidth} ${height}`} className="w-full h-auto">
                <defs>
                    <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={`var(--tw-color-${color}-400)`} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={`var(--tw-color-${color}-400)`} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <polyline fill={`url(#gradient-${color})`} stroke={`var(--tw-color-${color}-500)`} strokeWidth="2" points={points} />
            </svg>
        </div>
    );
};

const BarChart: React.FC<{ data: { label: string; value: number }[], title: string, color: string, height?: number }> = ({ data, title, color, height = 120 }) => {
    const svgWidth = 400;
    const padding = 20;
    const barWidth = (svgWidth - padding * 2) / data.length * 0.7;
    const barMargin = (svgWidth - padding * 2) / data.length * 0.3;
    const maxValue = Math.max(...data.map(d => d.value), 1);
    
    const totalValue = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div>
            <div className="flex justify-between items-baseline mb-1">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300">{title}</h4>
                <span className={`font-bold text-lg text-${color}-500`}>{totalValue.toFixed(0)} total</span>
            </div>
            <svg viewBox={`0 0 ${svgWidth} ${height}`} className="w-full h-auto">
                 {data.map((item, i) => {
                    const barHeight = (item.value / maxValue) * (height - padding * 2);
                    const x = padding + i * (barWidth + barMargin);
                    const y = height - padding - barHeight;
                    return (
                        <rect
                            key={item.label}
                            x={x}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            className={`fill-current text-${color}-500`}
                        />
                    );
                })}
            </svg>
             <div className="flex justify-around text-xs text-gray-500 mt-1">
                {data.map(item => <span key={item.label}>{item.label}</span>)}
            </div>
        </div>
    );
};


const PerformanceMetrics: React.FC = () => {
    const [responseTime, setResponseTime] = useState(() => generateData(20, 50, 200));
    const [cpuUsage, setCpuUsage] = useState(() => generateData(20, 10, 60));
    const [errorRate, setErrorRate] = useState([
        { label: '5xx', value: Math.random() * 5 },
        { label: '4xx', value: Math.random() * 20 },
        { label: 'JS', value: Math.random() * 10 }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setResponseTime(prev => [...prev.slice(1), Math.random() * 150 + 50]);
            setCpuUsage(prev => [...prev.slice(1), Math.random() * 50 + 10]);
            setErrorRate([
                { label: '5xx', value: Math.random() * 5 },
                { label: '4xx', value: Math.random() * 20 },
                { label: 'JS', value: Math.random() * 10 }
            ]);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <LineChart data={responseTime} title="API Response Time" color="blue" unit="ms" />
            <LineChart data={cpuUsage} title="Server CPU Utilization" color="green" unit="%" />
            <BarChart data={errorRate} title="Error Rates (last hour)" color="red" />
        </div>
    );
};

export default PerformanceMetrics;
