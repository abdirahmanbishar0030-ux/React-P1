import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  FiTrendingUp, FiTrendingDown, FiUsers, FiEye, FiTarget, 
  FiActivity, FiClock, FiDollarSign, FiCalendar, FiDownload,
  FiRefreshCw, FiFilter, FiMapPin, FiMonitor, FiSmartphone,
  FiTablet, FiGlobe, FiStar, FiThumbsUp, FiMessageCircle,
  FiShare2, FiChevronLeft, FiChevronRight, FiInfo,
  FiBarChart2, FiPieChart, FiZap, FiAward
} from 'react-icons/fi';

// ==================== CUSTOM HOOKS ====================

// WebSocket simulation for real-time data
const useRealTimeData = (initialData, interval = 5000) => {
  const [data, setData] = useState(initialData);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const intervalId = setInterval(() => {
      // Simulate real-time updates
      setData(prevData => ({
        ...prevData,
        liveVisitors: Math.floor(Math.random() * (300 - 200 + 1) + 200),
        totalVisitors: prevData.totalVisitors + Math.floor(Math.random() * 50)
      }));
    }, interval);

    return () => clearInterval(intervalId);
  }, [interval]);

  return { data, isConnected };
};

// Export data hook
const useExportData = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportToCSV = (data, filename) => {
    setIsExporting(true);
    setTimeout(() => {
      const headers = Object.keys(data[0] || {}).join(',');
      const rows = data.map(row => Object.values(row).join(','));
      const csv = [headers, ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setIsExporting(false);
    }, 1000);
  };

  return { exportToCSV, isExporting };
};

// ==================== COMPONENTS ====================

// Metric Card Component
const MetricCard = ({ title, value, change, icon: Icon, trend, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-50 border-blue-100',
    green: 'bg-green-50 border-green-100',
    purple: 'bg-purple-50 border-purple-100',
    orange: 'bg-orange-50 border-orange-100',
    red: 'bg-red-50 border-red-100'
  };

  return (
    <div className={`${colors[color]} rounded-xl border p-6 hover:shadow-lg transition-all duration-300 group`}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-white rounded-lg shadow-sm group-hover:scale-110 transition-transform">
          <Icon size={24} className={`text-${color}-600`} />
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold ${
          trend === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {trend === 'up' ? <FiTrendingUp size={16} /> : <FiTrendingDown size={16} />}
          {change}
        </div>
      </div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  );
};

// Line Chart Component
const LineChart = ({ data, labels, height = 300, color = '#3B82F6' }) => {
  const maxValue = Math.max(...data);
  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * 100,
    y: 100 - (value / maxValue) * 100
  }));

  const pathD = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    return `${path} L ${point.x} ${point.y}`;
  }, '');

  return (
    <div className="relative" style={{ height }}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((line) => (
          <line
            key={line}
            x1="0"
            y1={line}
            x2="100"
            y2={line}
            stroke="#E5E7EB"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={`${pathD} L 100 100 L 0 100 Z`}
          fill={`${color}20`}
          className="transition-all duration-500"
        />
        
        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="2"
          className="transition-all duration-500"
        />
        
        {/* Data points */}
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="1.5"
            fill={color}
            className="transition-all duration-500 hover:r-3 cursor-pointer"
          />
        ))}
      </svg>
      
      {/* Labels */}
      <div className="flex justify-between mt-2">
        {labels.map((label, index) => (
          <div key={index} className="text-xs text-gray-500 transform -rotate-45 origin-top-left">
            {label}
          </div>
        ))}
      </div>
    </div>
  );
};

// Donut Chart Component
const DonutChart = ({ data, size = 200 }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  
  const segments = data.map(item => {
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    const startRad = (startAngle - 90) * Math.PI / 180;
    const endRad = (endAngle - 90) * Math.PI / 180;
    
    const x1 = 50 + 40 * Math.cos(startRad);
    const y1 = 50 + 40 * Math.sin(startRad);
    const x2 = 50 + 40 * Math.cos(endRad);
    const y2 = 50 + 40 * Math.sin(endRad);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    return {
      ...item,
      path: `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`
    };
  });
  
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 100 100">
        {segments.map((segment, index) => (
          <path
            key={index}
            d={segment.path}
            fill={segment.color}
            className="transition-all duration-300 hover:opacity-80 cursor-pointer"
            stroke="white"
            strokeWidth="1"
          />
        ))}
        <circle cx="50" cy="50" r="25" fill="white" />
        <text x="50" y="55" textAnchor="middle" className="text-lg font-bold fill-gray-800">
          {total}
        </text>
        <text x="50" y="45" textAnchor="middle" className="text-xs fill-gray-500">
          Total
        </text>
      </svg>
      
      <div className="flex flex-wrap gap-3 mt-4 justify-center">
        {segments.map((segment, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
            <span className="text-xs text-gray-600">{segment.name}</span>
            <span className="text-xs font-semibold text-gray-800">{segment.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Page Performance Table
const PagePerformanceTable = ({ pages }) => {
  const [sortBy, setSortBy] = useState('views');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const sortedPages = useMemo(() => {
    return [...pages].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === 'views') {
        aVal = parseInt(a.views.replace(/,/g, ''));
        bVal = parseInt(b.views.replace(/,/g, ''));
      }
      
      if (sortOrder === 'desc') return bVal - aVal;
      return aVal - bVal;
    });
  }, [pages, sortBy, sortOrder]);
  
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };
  
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-gray-200">
          <tr>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Page</th>
            <th 
              className="text-right py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer hover:text-blue-600"
              onClick={() => handleSort('views')}
            >
              Views {sortBy === 'views' && (sortOrder === 'desc' ? '↓' : '↑')}
            </th>
            <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Bounce Rate</th>
            <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Avg. Time</th>
            <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Trend</th>
          </tr>
        </thead>
        <tbody>
          {sortedPages.map((page, idx) => (
            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-3 px-4">
                <div>
                  <p className="font-medium text-gray-800">{page.page}</p>
                  <p className="text-xs text-gray-500">{page.path}</p>
                </div>
              </td>
              <td className="text-right py-3 px-4 font-semibold text-gray-800">{page.views}</td>
              <td className="text-right py-3 px-4 text-gray-600">{page.bounce}</td>
              <td className="text-right py-3 px-4 text-gray-600">{page.time}</td>
              <td className="text-right py-3 px-4">
                {page.trend === 'up' ? (
                  <FiTrendingUp className="inline text-green-500" />
                ) : (
                  <FiTrendingDown className="inline text-red-500" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Real-time Visitors Widget
const RealTimeVisitors = ({ count }) => {
  const [bubbles] = useState(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2
  })));
  
  return (
    <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-6 text-white overflow-hidden">
      {/* Animated background bubbles */}
      {bubbles.map(bubble => (
        <div
          key={bubble.id}
          className="absolute rounded-full bg-white opacity-10 animate-float"
          style={{
            left: `${bubble.left}%`,
            bottom: '-20px',
            width: `${10 + Math.random() * 20}px`,
            height: `${10 + Math.random() * 20}px`,
            animationDelay: `${bubble.delay}s`,
            animationDuration: `${bubble.duration}s`
          }}
        />
      ))}
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="relative">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-green-400 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <span className="text-sm font-medium">Live Visitors</span>
        </div>
        
        <div className="text-5xl font-bold mb-2">{count}</div>
        <p className="text-blue-100 text-sm">Currently active on your site</p>
        
        <div className="mt-4 flex gap-4 text-sm">
          <div>
            <div className="text-blue-200">Pages/min</div>
            <div className="font-semibold">247</div>
          </div>
          <div>
            <div className="text-blue-200">Avg. session</div>
            <div className="font-semibold">4m 32s</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Date Range Picker
const DateRangePicker = ({ range, onRangeChange }) => {
  const ranges = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
    { id: 'custom', label: 'Custom' }
  ];
  
  return (
    <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
      {ranges.map((r) => (
        <button
          key={r.id}
          onClick={() => onRangeChange(r.id)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            range === r.id
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
};

// ==================== MAIN ANALYTICS COMPONENT ====================

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const { exportToCSV, isExporting } = useExportData();
  
  // Real-time data
  const realTime = useRealTimeData({ liveVisitors: 247, totalVisitors: 124567 }, 5000);
  
  // Analytics data
  const metrics = useMemo(() => [
    { title: 'Total Visitors', value: realTime.data.totalVisitors.toLocaleString(), change: '+12.5%', trend: 'up', icon: FiUsers, color: 'blue' },
    { title: 'Page Views', value: '845,231', change: '+8.2%', trend: 'up', icon: FiEye, color: 'green' },
    { title: 'Conversion Rate', value: '3.24%', change: '+0.8%', trend: 'up', icon: FiTarget, color: 'purple' },
    { title: 'Bounce Rate', value: '42.3%', change: '-5.1%', trend: 'down', icon: FiActivity, color: 'orange' },
    { title: 'Avg. Session', value: '4m 32s', change: '+0.3m', trend: 'up', icon: FiClock, color: 'blue' },
    { title: 'Revenue', value: '$47,892', change: '+18.3%', trend: 'up', icon: FiDollarSign, color: 'green' }
  ], [realTime.data.totalVisitors]);

  // Traffic data based on time range
  const trafficData = useMemo(() => ({
    week: {
      data: [1200, 1450, 1320, 1680, 1940, 2230, 1980],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    month: {
      data: [12500, 14300, 15800, 14200, 16900, 18700, 16500, 17800, 19200, 18500, 19800, 21300, 20500, 19800, 22300, 23400, 21900, 22800, 24200, 23800, 25100, 26700, 25900, 27300, 26800, 28200, 29100, 28500, 29800, 30200],
      labels: Array.from({ length: 30 }, (_, i) => `${i + 1}`)
    },
    year: {
      data: [125000, 143000, 158000, 142000, 169000, 187000, 205000, 223000, 241000, 258000, 276000, 294000],
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    }
  }), []);

  const currentTraffic = trafficData[timeRange] || trafficData.week;

  const topPages = [
    { page: 'Homepage', path: '/home', views: '45,231', bounce: '32%', time: '2:45', trend: 'up' },
    { page: 'Products', path: '/products', views: '32,847', bounce: '45%', time: '3:12', trend: 'up' },
    { page: 'About Us', path: '/about', views: '18,924', bounce: '28%', time: '1:58', trend: 'down' },
    { page: 'Contact', path: '/contact', views: '12,456', bounce: '52%', time: '1:23', trend: 'up' },
    { page: 'Blog', path: '/blog', views: '9,843', bounce: '38%', time: '3:45', trend: 'up' }
  ];

  const devices = [
    { name: 'Desktop', percentage: 58, icon: FiMonitor, color: '#3B82F6' },
    { name: 'Mobile', percentage: 32, icon: FiSmartphone, color: '#10B981' },
    { name: 'Tablet', percentage: 10, icon: FiTablet, color: '#8B5CF6' }
  ];

  const locations = [
    { country: 'United States', visitors: '45,231', flag: '🇺🇸', percentage: 32 },
    { country: 'United Kingdom', visitors: '23,847', flag: '🇬🇧', percentage: 17 },
    { country: 'Canada', visitors: '18,924', flag: '🇨🇦', percentage: 13 },
    { country: 'Australia', visitors: '12,456', flag: '🇦🇺', percentage: 9 },
    { country: 'Germany', visitors: '9,843', flag: '🇩🇪', percentage: 7 }
  ];

  const engagementMetrics = [
    { label: 'Comments', value: '2,847', icon: FiMessageCircle, color: 'blue', change: '+15%' },
    { label: 'Shares', value: '5,231', icon: FiShare2, color: 'green', change: '+23%' },
    { label: 'Likes', value: '12,456', icon: FiThumbsUp, color: 'purple', change: '+8%' },
    { label: 'Avg Rating', value: '4.8', icon: FiStar, color: 'yellow', change: '+0.3' }
  ];

  // Handle refresh
  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  }, []);

  // Handle export
  const handleExport = () => {
    const exportData = topPages.map(page => ({
      Page: page.page,
      Views: page.views,
      'Bounce Rate': page.bounce,
      'Avg Time': page.time
    }));
    exportToCSV(exportData, 'analytics_report');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Real-time insights and performance metrics
            {realTime.isConnected && (
              <span className="inline-flex items-center gap-1 ml-2 text-green-600">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Live
              </span>
            )}
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            <FiRefreshCw className={isRefreshing ? 'animate-spin' : ''} size={16} />
            Refresh
          </button>
          
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
          >
            {isExporting ? (
              <FiRefreshCw className="animate-spin" size={16} />
            ) : (
              <FiDownload size={16} />
            )}
            Export Report
          </button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex justify-between items-center">
        <DateRangePicker range={timeRange} onRangeChange={setTimeRange} />
        
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <FiFilter size={18} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <FiBarChart2 size={18} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <FiPieChart size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedMetric(metric.title)}
            className="cursor-pointer transform transition-all duration-300 hover:scale-105"
          >
            <MetricCard {...metric} />
          </div>
        ))}
      </div>

      {/* Real-time and Traffic Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Traffic Overview</h2>
              <div className="flex gap-2">
                <button className="text-xs text-gray-500 hover:text-gray-700">
                  <FiInfo size={14} />
                </button>
              </div>
            </div>
            <LineChart
              data={currentTraffic.data}
              labels={currentTraffic.labels}
              height={300}
              color="#3B82F6"
            />
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Total Traffic: {currentTraffic.data.reduce((a, b) => a + b, 0).toLocaleString()}</span>
                <span>Peak: {Math.max(...currentTraffic.data).toLocaleString()}</span>
                <span>Average: {Math.floor(currentTraffic.data.reduce((a, b) => a + b, 0) / currentTraffic.data.length).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <RealTimeVisitors count={realTime.data.liveVisitors} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Performing Pages</h2>
          <PagePerformanceTable pages={topPages} />
        </div>

        {/* Device Breakdown with Donut Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Device Breakdown</h2>
          <DonutChart
            data={devices.map(device => ({
              name: device.name,
              value: device.percentage,
              color: device.color
            }))}
            size={200}
          />
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Locations</h2>
          <div className="space-y-4">
            {locations.map((location, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{location.flag}</span>
                    <span className="text-gray-700 font-medium">{location.country}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-800 font-semibold">{location.visitors}</span>
                    <span className="text-gray-500 text-sm ml-2">({location.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${location.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Countries</span>
              <span className="font-semibold text-gray-800">127</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-600">Global Reach</span>
              <span className="font-semibold text-gray-800">6 Continents</span>
            </div>
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Engagement Metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            {engagementMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              const colorClasses = {
                blue: 'bg-blue-50 text-blue-600',
                green: 'bg-green-50 text-green-600',
                purple: 'bg-purple-50 text-purple-600',
                yellow: 'bg-yellow-50 text-yellow-600'
              };
              
              return (
                <div key={idx} className={`${colorClasses[metric.color]} rounded-xl p-4 text-center transition-all hover:scale-105 cursor-pointer`}>
                  <Icon size={32} className="mx-auto mb-2" />
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm font-medium">{metric.label}</div>
                  <div className="text-xs mt-1 text-green-600">{metric.change}</div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiZap className="text-yellow-500" />
                <span className="text-sm text-gray-600">Engagement Score</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-gray-800">87</span>
                <span className="text-sm text-green-600">+12%</span>
              </div>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '87%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <FiAward size={24} />
          <h2 className="text-xl font-bold">Key Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="text-sm opacity-90">Highest traffic day</p>
            <p className="text-2xl font-bold mt-1">Wednesday</p>
            <p className="text-sm mt-2">↑ 23% vs average</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="text-sm opacity-90">Best converting source</p>
            <p className="text-2xl font-bold mt-1">Organic Search</p>
            <p className="text-sm mt-2">4.2% conversion rate</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="text-sm opacity-90">Peak hour</p>
            <p className="text-2xl font-bold mt-1">2 PM - 4 PM</p>
            <p className="text-sm mt-2">↑ 45% more visitors</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add CSS animations
const styles = `
@keyframes float {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.1;
  }
  50% {
    transform: translateY(-100px) scale(1.2);
    opacity: 0.05;
  }
  100% {
    transform: translateY(-200px) scale(0.8);
    opacity: 0;
  }
}

.animate-float {
  animation: float linear infinite;
}
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default Analytics;