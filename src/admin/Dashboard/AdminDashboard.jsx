import AdminLayout from '../AdminLayout'
import { MONTHLY_REVENUE, BEST_SELLERS, formatPrice } from '../mockData'
import '../AdminLayout.css'
import './AdminDashboard.css'

// Simple SVG line chart
const LineChart = ({ data }) => {
  const width = 600
  const height = 200
  const padding = { top: 20, right: 20, bottom: 40, left: 80 }

  const values = data.map(d => d.value)
  const minVal = Math.min(...values)
  const maxVal = Math.max(...values)

  const xStep = (width - padding.left - padding.right) / (data.length - 1)
  const yScale = (val) =>
    height - padding.bottom - ((val - minVal) / (maxVal - minVal || 1)) * (height - padding.top - padding.bottom)

  const points = data.map((d, i) => ({
    x: padding.left + i * xStep,
    y: yScale(d.value),
    label: d.month,
    value: d.value,
  }))

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`

  const yTicks = [minVal, (minVal + maxVal) / 2, maxVal]

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
      {/* Y axis ticks */}
      {yTicks.map((val, i) => (
        <g key={i}>
          <line x1={padding.left} y1={yScale(val)} x2={width - padding.right} y2={yScale(val)}
            stroke="#eee" strokeWidth="1" strokeDasharray="4,4" />
          <text x={padding.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#aaa">
            {(val / 1000000).toFixed(0)}tr
          </text>
        </g>
      ))}

      {/* Area fill */}
      <path d={areaD} fill="#DB4444" fillOpacity="0.08" />

      {/* Line */}
      <path d={pathD} fill="none" stroke="#DB4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Dots + labels */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#DB4444" stroke="#fff" strokeWidth="2" />
          <text x={p.x} y={height - padding.bottom + 16} textAnchor="middle" fontSize="11" fill="#888">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="admin-page-header">
        <h1>Bảng điều khiển</h1>
      </div>

      <div className="dashboard-content">
        {/* Revenue Chart */}
        <div className="admin-card chart-card">
          <h2 className="section-label">Tổng quan kinh doanh</h2>
          <div className="chart-wrapper">
            <LineChart data={MONTHLY_REVENUE} />
          </div>
          <div className="total-revenue">
            <span className="revenue-number">{formatPrice(450000000)}</span>
            <span className="revenue-label">Tổng doanh thu tháng này</span>
          </div>
        </div>

        {/* Best Sellers */}
        <div className="admin-card">
          <h2 className="section-label">Sản phẩm bán chạy nhất trong tháng</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Tên sản phẩm</th>
                  <th>Giá</th>
                  <th>Số lượng bán</th>
                </tr>
              </thead>
              <tbody>
                {BEST_SELLERS.map(p => (
                  <tr key={p.id}>
                    <td><img src={p.image} alt={p.name} className="product-thumb" /></td>
                    <td>{p.name}</td>
                    <td>{formatPrice(p.price)}</td>
                    <td>{p.sold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
