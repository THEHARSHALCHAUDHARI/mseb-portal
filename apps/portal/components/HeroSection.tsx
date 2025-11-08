export default function HeroSection() {
  return (
    <section className="bg-card p-8 rounded-lg shadow-sm">
      <h2 className="text-3xl font-bold text-primary mb-4">
        Welcome To Our Website...
      </h2>
      <div className="prose max-w-none text-muted-foreground">
        <p>
          MSEB Employees Co-op Cr Soc.Ltd. Mumbai consists of the employees of 
          Holding Company, MAHAGENCO, MAHADISCOM & MAHATRANSCO.
        </p>
        <p className="mt-4">
          We are very proud to say that society begins in year 1975 as a seed of 
          a co-operative tree and today after 40 years progress is continued. 
          A seed sowed by Mr Shripati Bilgi Saheb, Shri V.K.Kulkarni And Mr.K.B.Raut 
          become a big tree having turnover more than Rs. 84 Crores. It also possible 
          only because of our respected past and present Members, Members of Managing 
          Committee and working Staff of this Credit Society.
        </p>
      </div>
      <a
        href="/about"
        className="text-primary font-medium mt-4 inline-block hover:underline"
      >
        read more...
      </a>
    </section>
  )
}