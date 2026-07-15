import React from 'react'
import Container from './Container';
import { payment } from '../assets';
import FooterTop from './FooterTop';

const Footer = () => {
  return (
    <div className="mt-10 max-w-6xl mx-auto">
      <FooterTop/>
      <Container className="flex flex-col md:flex-row items-center justify-between gap-4 ">
        <p>@2026 My Company. All rights reserved.</p>
        <img src={payment} alt="payment-img" className='object-cover'/>
      </Container>

    </div>
  )
}

export default Footer;