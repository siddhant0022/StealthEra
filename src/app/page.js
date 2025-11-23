import DemoOne from '@/components/client'
import { Features } from '@/components/features-8'
import { GlowingEffectDemo } from '@/components/features-down'
import HoverFooter from '@/components/footer'
import HeroSectionOne from '@/components/hero-section-demo-1'
import { HeroScrollDemo } from '@/components/HeroScrollDemo'

import { TestimonialsSectionDemo } from '@/components/testimonial'
import { BackgroundRippleEffect } from '@/components/ui/background-ripple-effect'
import React from 'react'

function page() {
  return (
    <div >
      <BackgroundRippleEffect/>
      <HeroSectionOne/>
      <HeroScrollDemo/>
      <DemoOne/>
      
      <Features/>
      <TestimonialsSectionDemo/>
      <h1 className='mt-16 mb-1 text-4xl text-center font-semibold '>Why Eldercare Feels Like a Race Against Time</h1>
      <GlowingEffectDemo/>
      <HoverFooter/>
    </div>
  )
}

export default page