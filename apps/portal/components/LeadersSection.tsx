interface Leader {
  name: string
  position: string
  image: string
}

const leaders: Leader[] = [
  {
    name: 'Mr. Pravin Zanjad',
    position: 'Chairman (Prakashgad)',
    image: '/images/chairman.jpg'
  },
  {
    name: 'Mrs. Sayali Kamble',
    position: 'Hon. Secretary (Prakashgad)',
    image: '/images/secretary.jpg'
  }
]

export default function LeadersSection() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Our Leaders</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {leaders.map((leader, index) => (
          <div
            key={index}
            className="bg-card p-6 rounded-lg shadow-sm text-center"
          >
            <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">Photo</span>
            </div>
            <h3 className="text-lg font-bold">{leader.name}</h3>
            <p className="text-primary">{leader.position}</p>
          </div>
        ))}
      </div>
    </section>
  )
}