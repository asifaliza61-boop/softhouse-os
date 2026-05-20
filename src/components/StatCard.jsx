// Reusable stat card: dark bg, shows number, label, badge with color
// props: title, value, badge, badgeColor (green|orange|red)
export default function StatCard({ title, value, badge, badgeColor = 'orange' }) {
  const colors = {
    green: 'bg-green-500/10 text-green-400',
    orange: 'bg-orange-500/10 text-orange-400',
    red: 'bg-red-500/10 text-red-400',
  }
  return (
    <div className="bg-dark-600 border border-dark-500 rounded-xl p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{title}</p>
      {badge && (
        <span className={`text-xs px-2 py-0.5 rounded-full mt-2 inline-block ${colors[badgeColor]}`}>
          {badge}
        </span>
      )}
    </div>
  )
}