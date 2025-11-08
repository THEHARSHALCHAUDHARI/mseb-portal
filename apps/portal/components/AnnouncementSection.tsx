export default function AnnouncementSection() {
  return (
    <section className="bg-card p-8 rounded-lg shadow-sm border-l-4 border-primary">
      <h2 className="text-2xl font-bold mb-4">Important Announcement</h2>
      <p className="text-muted-foreground mb-2">
        w.e.f. 1/7/2023. As per Resolution passed in Special Meeting dated 09/06/2023 it is decided:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          To increase Members Monthly Contribution from Rs. 600/- to Rs. 1100/- 
          (Shares Rs. 1000/- & Mrutunjay Yojna Rs. 100/-)
        </li>
      </ul>
    </section>
  )
}