import React, { useState } from 'react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  
  // Sample analytics data
  const metrics = [
    { title: 'Total Visitors', value: '124,567', change: '+12.5%', trend: 'up', icon: '👥' },
    { title: 'Page Views', value: '845,231', change: '+8.2%', trend: 'up', icon: '📄' },
    { title: 'Conversion Rate', value: '3.24%', change: '+0.8%', trend: 'up', icon: '🎯' },
    { title: 'Bounce Rate', value: '42.3%', change: '-5.1%', trend: 'down', icon: '📉' },
    { title: 'Avg. Session', value: '4m 32s', change: '+0.3m', trend: 'up', icon: '⏱️' },
    { title: 'Revenue', value: '$47,892', change: '+18.3%', trend: 'up', icon: '💰' }
  ];

  const trafficData = {
    week: [1200, 1450, 1320, 1680, 1940, 2230, 1980],
    month: [12500, 14300, 15800, 14200, 16900, 18700, 16500, 17800, 19200, 18500, 19800, 21300],
    year: [125000, 143000, 158000, 142000, 169000, 187000]
  };

  const topPages = [
    { page: '/home', views: '45,231', bounce: '32%', time: '2:45' },
    { page: '/products', views: '32,847', bounce: '45%', time: '3:12' },
    { page: '/about', views: '18,924', bounce: '28%', time: '1:58' },
    { page: '/contact', views: '12,456', bounce: '52%', time: '1:23' },
    { page: '/blog', views: '9,843', bounce: '38%', time: '3:45' }
  ];

  const devices = [
    { name: 'Desktop', percentage: 58, icon: '💻', color: 'bg-blue-500' },
    { name: 'Mobile', percentage: 32, icon: '📱', color: 'bg-green-500' },
    { name: 'Tablet', percentage: 10, icon: '📟', color: 'bg-purple-500' }
  ];

  const locations = [
    { country: 'United States', visitors: '45,231', flag: '🇺🇸' },
    { country: 'United Kingdom', visitors: '23,847', flag: '🇬🇧' },
    { country: 'Canada', visitors: '18,924', flag: '🇨🇦' },
    { country: 'Australia', visitors: '12,456', flag: '🇦🇺' },
    { country: 'Germany', visitors: '9,843', flag: '🇩🇪' }
  ];

  const maxValue = Math.max(...(timeRange === 'week' ? trafficData.week : 
                                 timeRange === 'month' ? trafficData.month : 
                                 trafficData.year));

  const currentData = timeRange === 'week' ? trafficData.week :
                      timeRange === 'month' ? trafficData.month.slice(0, 12) :
                      trafficData.year;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
        
        {/* Time Range Selector */}
        <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
          {['week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{metric.icon}</span>
              <span className={`text-sm font-semibold ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{metric.title}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-1">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Traffic Chart - Simplified Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Traffic Overview</h2>
        <div className="flex items-end gap-2 h-64">
          {currentData.map((value, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg hover:from-blue-600 transition-all duration-300"
                style={{ height: `${(value / maxValue) * 100}%`, minHeight: '4px' }}
              ></div>
              <span className="text-xs text-gray-500 mt-2 transform -rotate-45 origin-top-left">
                {timeRange === 'week' ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][idx] :
                 timeRange === 'month' ? `${idx+1}` :
                 ['Jan','Feb','Mar','Apr','May','Jun'][idx]}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Total Traffic: {currentData.reduce((a,b) => a + b, 0).toLocaleString()}</span>
            <span>Peak: {Math.max(...currentData).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Pages</h2>
          <div className="space-y-3">
            {topPages.map((page, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{page.page}</p>
                  <div className="flex gap-4 text-xs text-gray-500 mt-1">
                    <span>👁️ {page.views} views</span>
                    <span>📤 {page.bounce} bounce</span>
                    <span>⏱️ {page.time} avg</span>
                  </div>
                </div>
                <div className="text-blue-600 text-sm font-semibold">
                  {Math.round((parseInt(page.views.replace(/,/g, '')) / 1000))}k
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Device Breakdown</h2>
          <div className="space-y-4">
            {devices.map((device, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{device.icon}</span>
                    <span className="text-gray-700 font-medium">{device.name}</span>
                  </div>
                  <span className="text-gray-800 font-semibold">{device.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${device.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${device.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Real-time Visitors */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm text-gray-600">Live Visitors</span>
              </div>
              <span className="text-2xl font-bold text-gray-800">247</span>
            </div>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Locations</h2>
          <div className="space-y-3">
            {locations.map((location, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{location.flag}</span>
                  <span className="text-gray-700">{location.country}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-600">{location.visitors} visitors</span>
                  <div className="w-24 bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{ width: `${(parseInt(location.visitors.replace(/,/g, '')) / 45231) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Engagement Metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">💬</div>
              <div className="text-2xl font-bold text-gray-800">2,847</div>
              <div className="text-sm text-gray-600">Comments</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2">🔄</div>
              <div className="text-2xl font-bold text-gray-800">5,231</div>
              <div className="text-sm text-gray-600">Shares</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-2">❤️</div>
              <div className="text-2xl font-bold text-gray-800">12,456</div>
              <div className="text-sm text-gray-600">Likes</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-gray-800">4.8</div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition shadow-sm">
          <span>📊</span>
          Export Report
        </button>
      </div>
    </div>
  );
};

export default Analytics;