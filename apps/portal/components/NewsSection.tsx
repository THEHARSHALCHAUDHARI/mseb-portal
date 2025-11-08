const newsItems = [
  {
    title: 'New Interest Rates on Deposit',
    items: [
      '3 months to less than 6 months : 3%',
      '6 months to less than 12 months : 4%',
      '12 months to less than 18 months : 5%',
      '18 months to less than 24 months: 6%',
      '24 months : 6.5%'
    ]
  },
  {
    title: 'Unpaid Dividend 2021-2022',
    description: 'Members are requested to check the list.'
  },
  {
    title: 'PLA for the Year 2024 - 2025',
    description: 'The provisional list has been published.'
  }
]

export default function NewsSection() {
  return (
    <div className="bg-card p-6 rounded-lg shadow-sm">
      <h3 className="text-xl font-bold mb-4 text-primary flex items-center gap-2">
        <span className="material-icons">campaign</span>
        Latest News
      </h3>
      <div className="space-y-4">
        {newsItems.map((news, index) => (
          <div key={index} className={index > 0 ? 'border-t pt-4' : ''}>
            <h4 className="font-semibold">{news.title}</h4>
            {news.items ? (
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1">
                {news.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground mt-1">
                {news.description}
              </p>
            )}
          </div>
        ))}
      </div>
      <a
        href="/news"
        className="text-primary font-medium mt-4 inline-block hover:underline"
      >
        View all news...
      </a>
    </div>
  )
}