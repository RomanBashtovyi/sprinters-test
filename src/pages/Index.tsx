import Header from '@/components/Header'
import CarrierProfile from '@/components/CarrierProfile'
import CompanyDescription from '@/components/CompanyDescription'
import DriversSection from '@/components/DriversSection'
import ServicesSection from '@/components/ServicesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import Footer from '@/components/Footer'

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="relative">
        <div className="bg-[#F8F8FD] relative overflow-hidden pt-16 md:pt-20">
          <div className="relative z-10">
            <Header />

            <div className="container mx-auto px-4 py-4 md:py-8 relative">
              <div className="absolute top-0 -left-8 md:-left-16 w-48 h-48 md:w-64 md:h-64 pointer-events-none z-0">
                <img
                  src="/Pattern.png"
                  alt=""
                  className="w-full h-full object-contain opacity-100"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-80 h-80 md:w-[500px] md:h-[500px] pointer-events-none z-0">
                <img
                  src="/Pattern1.png"
                  alt=""
                  className="w-full h-full object-contain opacity-100"
                />
              </div>

              <div className="relative z-10 pl-8 md:pl-16">
                <div className="mb-4 md:mb-6 text-xs md:text-sm text-muted-foreground">
                  <a
                    href="/"
                    className="hover:text-primary"
                  >
                    Головна
                  </a>
                  {' / '}
                  <a
                    href="/carriers"
                    className="hover:text-primary"
                  >
                    Профіль перевізника
                  </a>
                  {' / '}
                  <span className="text-foreground">
                    Stripe
                  </span>
                </div>

                <CarrierProfile />
              </div>
            </div>
          </div>
        </div>

        <main className="container mx-auto px-4 py-4 md:py-8">
          <CompanyDescription />
          <DriversSection />
          <ServicesSection />
        </main>

        <div className="bg-[#F8F8FD] relative">
          <div className="container mx-auto px-4 pt-8 md:pt-12 pb-0 relative overflow-hidden">
            <TestimonialsSection />
          </div>

          <Footer />
        </div>
      </div>
    </div>
  )
}

export default Index
