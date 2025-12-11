import { useState } from 'react';

export const Faq = () => {
  const faqItems = [
    {
      id: 1,
      number: '01',
      color: 'blue',
      question: 'What is website development, and why is it important for my business?',
      answer:
        'Website development involves creating and maintaining websites for businesses or individuals. Its crucial for businesses because a well-designed and functional website serves as a digital storefront, showcasing products, services, and brand identity to potential customers worldwide.',
    },
    {
      id: 2,
      number: '02',
      color: 'orange',
      question: 'What steps are involved in the website development process?',
      answer:
        'The website development process typically includes planning, design, development, testing, and deployment. Planning involves defining goals, target audience, and features. Design focuses on layout, visuals, and user experience. Development involves coding and building functionality. Testing ensures the website works as intended across different devices and browsers, and deployment makes the site live.',
    },
    {
      id: 3,
      number: '03',
      color: 'blue',
      question: 'Do you offer custom website development services?',
      answer:
        'Yes, we specialize in custom website development tailored to meet the unique needs and preferences of each client. Our team works closely with you to understand your business requirements and develop a customized solution that aligns with your goals.',
    },
    {
      id: 4,
      number: '04',
      color: 'orange',
      question: 'Do you provide website maintenance and support services?',
      answer:
        'Absolutely, we offer ongoing website maintenance and support services to ensure your website remains secure, up-to-date, and optimized for performance. Our team handles tasks such as software updates, security patches, content updates, and technical support.',
    },
    {
      id: 5,
      number: '05',
      color: 'orange',
      question: 'Is search engine optimization (SEO) included in your website developement services?',
      answer:
        'Yes, we prioritize SEO best practices during website development to optimize your site for search engines and improve visibility in search results. From clean code and mobile responsiveness to keyword optimization and meta tags, we implement strategies to enhance your sites SEO performance.'
    },
    {
      id: 6,
      number: '06',
      color: 'orange',
      question: 'How long does it take to develop a website?',
      answer:
       'The timeline for website development varies depending on factors such as project complexity, features, design requirements, and client feedback. We work diligently to deliver high-quality websites within reasonable timeframes, ensuring timely completion while maintaining quality standards.'
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container  w-full pt-[150px]  md:pt-[100px] md:pl-[200px] px-4 flex flex-col items-center">
      <div className="border-t-2 border-blue-700 w-full shadow-lg p-6 rounded-lg bg-slate-100 max-w-4xl mb-8">
      <h1 className="text-gray-800 text-2xl sm:text-3xl font-bold text-center mb-6">
        Explore our FAQ section for instant clarity on Website Development Services.
      </h1>

      <div className="w-full max-w-4xl space-y-10">
        {faqItems.map((faq, index) => (
          <div key={faq.id} className="border-t bg-slate-100 pt-4">
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center text-left"
            >
              <div className="flex gap-4 items-center">
                <div
                  className={`h-[30px] w-[30px] flex items-center justify-center rounded-full text-sm font-bold
                  ${faq.color === 'blue'
                      ? 'bg-black text-white'
                      : 'bg-black text-white'
                    }`}
                >
                  {faq.number}
                </div>
                <span
                  className={`text-lg font-medium
                  ${faq.color === 'blue' ? 'text-black' : 'text-black'}`}
                >
                  {faq.question}
                </span>
              </div>
              <span className="text-black text-2xl">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>

            {openIndex === index && (
              <div className="mt-3 pl-12 pr-2 text-gray-800 text-sm sm:text-base leading-relaxed transition-all duration-300 ease-in-out">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};
