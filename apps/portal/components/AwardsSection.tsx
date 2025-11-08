export default function AwardsSection() {
  const awards = [
    { id: 1, title: 'Sahakar Gaurav certificate', image: '/images/award1.jpg' },
    { id: 2, title: 'Prashasti Patra certificate', image: '/images/award2.jpg' },
    { id: 3, title: 'Prashansa certificate', image: '/images/award3.jpg' }
  ]

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Awards & Recognition</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {awards.map((award) => (
          <div
            key={award.id}
            className="bg-card rounded-lg shadow-sm p-4 text-center"
          >
            <div className="w-full h-48 bg-gray-200 rounded flex items-center justify-center mb-4">
              <span className="text-gray-400">{award.title}</span>
            </div>
            <p className="text-sm font-medium">{award.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}