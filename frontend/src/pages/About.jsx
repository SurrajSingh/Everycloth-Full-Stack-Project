import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsLetterBox from '../components/NewsLatterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-112.5' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-1/2 text-gray-600'>
          <p>We are a modern clothing brand dedicated to creating stylish, comfortable, and high-quality apparel for everyday wear. Our focus is on thoughtful design, premium fabrics, and reliable craftsmanship that ensure each piece looks good, feels great, and lasts longer. We believe fashion should be simple, accessible, and confidence-boosting for everyone.</p>
          <p>At every step—from design to delivery—we prioritize quality, convenience, and customer satisfaction. Our goal is to make your shopping experience seamless while offering clothing that fits your lifestyle and personality. Whether you’re dressing for comfort, style, or both, we’re here to help you wear what feels right.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>To craft timeless apparel using superior materials and thoughtful design, delivering elegance, comfort, and lasting value to our customers.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We are committed to delivering clothing that meets high standards of quality, comfort, and durability. Every product goes through multiple quality checks before reaching you.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>From browsing to delivery, we’ve designed every step to save your time and keep things simple.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>We believe great fashion deserves great service. Our dedicated team ensures personalized support and prompt solutions whenever you need help.</p>
        </div>
      </div>

      <NewsLetterBox />
      
    </div>
  )
}

export default About