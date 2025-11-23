import { TestimonialsSection } from "@/components/testimonials-with-marquee"


const testimonials = [
  {
    author: {
      name: "Ruhi, Mumbai",
      handle: "@ruhi",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "StealthEra auto-detected Dad's heart attack and called an ambulance. 10 minutes later, it'd have been fatal.",
    href: "https://twitter.com/ruhi"
  },
  {
    author: {
      name: "Arjun, Chennai",
      handle: "@arjuntech",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "Mom wandered at 3 AM. StealthEra's geofencing saved her.",
    href: "https://twitter.com/arjuntech"
  },
  {
    author: {
      name: "Sofia, Delhi ",
      handle: "@sofia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "I'm in Delhi, my parents in Kerala. StealthEra's alerts let me sleep."
  }
]

export function TestimonialsSectionDemo() {
  return (
    <TestimonialsSection
      title="Trusted by developers worldwide"
      description="Join thousands of developers who are already building the future with our AI platform"
      testimonials={testimonials}
    />
  )
}

