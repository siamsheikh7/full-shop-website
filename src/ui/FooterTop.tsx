import React from 'react'
import Container from './Container';
import Image_1 from '../assets/guarantee.png';
import Image_2 from '../assets/gift-box.png';
import Image_3 from '../assets/shopping-bag.png';

const FooterTop = () => {
    const incentives = [
    {
      name: "Free shipping",
      imageSrc: Image_3,
      description:
        "It's not actually free we just price it into the products. Someone's paying for it, and it's not us.",
    },
    {
      name: "10-year warranty",
      imageSrc:
        Image_1,
      description:
        "If it breaks in the first 10 years we'll replace it. After that you're on your own though.",
    },
    {
      name: "Exchanges",

      imageSrc:
        Image_2,
      description:
        "If you don't like it, trade it to one of your friends for something of theirs. Don't send it here though.",
    },
  ];
  return (
    <Container className="py-0">
        <div className="rounded-2xl bg-[#f6f6f6] px-6 py-16 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-xl lg:max-w-none text-center">
                <div className="text-center">
                    <h2  className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">We build quality products</h2>
                </div>
            </div>
            <div className="mx-auto mt-12 grid max-w-sm grid-cols-1 gap-8 sm:max-w-none lg:grid-cols-3">
                {incentives.map((item) => (
                    <div key={item.name} className="text-center">
                        <img src={item.imageSrc} alt={item.name} className="mx-auto h-12 w-12" />
                        <h3 className="mt-4 text-lg font-medium text-gray-900">{item.name}</h3>
                        <p className="mt-2 text-sm text-gray-500">{item.description}</p>
                    </div>
                ))}
            </div>
        
        
        
        </div>  
    </Container>
  )
}

export default FooterTop