import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star } from 'lucide-react'

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Ben Yardley',
      location: 'Київ - Кишинів',
      date: '1 May 2023',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      avatar: '/photo Testimonials.png',
    },
    {
      name: 'Craig Martin',
      location: 'Львів - Париж',
      date: '1 May 2023',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      avatar: '/photo Testimonials-1.png',
    },
  ]

  return (
    <div>
      <div className="grid md:grid-cols-[1fr,2fr] gap-6 md:gap-8 mb-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Що{' '}
            <span style={{ color: '#26A4FF' }}>
              кажуть люди?
            </span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mb-6">
            Lorem ipsum dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo
            consequat.
          </p>
          <Button className="w-full md:w-auto">
            Залишити відгук
          </Button>
        </div>

        <div className="relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] pointer-events-none z-0">
              <img
                src="/Pattern1.png"
                alt=""
                className="w-full h-full object-contain opacity-100"
              />
            </div>

            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="p-4 md:p-6 relative"
              >
                <div className="flex items-start gap-3 md:gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground text-sm md:text-base">
                      {testimonial.name}
                    </h3>
                    <p className="text-xs md:text-sm text-primary">
                      {testimonial.location}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.date}
                    </p>
                  </div>
                </div>
                <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed">
                  {testimonial.text}
                </p>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 md:w-4 md:h-4 fill-primary text-primary"
                      />
                    )
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="flex justify-center gap-2 pt-8 md:pt-12 pb-8 md:pb-12">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <button
                key={i}
                className={`w-4 h-4 rounded-full transition-colors ${
                  i === 0 ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialsSection
