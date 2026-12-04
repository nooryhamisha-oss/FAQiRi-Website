import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-[#F5F2E9] text-[#17352B] font-sans overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 z-10">
          <span className="inline-block bg-[#DFE9DF] text-[#176B50] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            More Than a Store... <br />
            <span className="text-[#D98243]">A Trusted Companion</span>
          </h1>
          <p className="text-[#65766D] text-lg mb-8 max-w-md leading-relaxed">
            At FAQiRi, we believe in quality, trust and a better shopping experience for everyone.
          </p>
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-2 bg-[#176B50] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#12503B] transition-colors"
          >
            Discover Our Story
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </Link>
        </div>
        
        {/* Hero Image Placeholder (You can replace src with your actual image) */}
        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-[#176B50] rounded-tl-[100px] rounded-br-[100px] -m-4 opacity-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="FAQiRi Brand" 
            className="relative z-10 w-full rounded-tl-[80px] rounded-br-[80px] object-cover shadow-xl"
          />
        </div>
      </section>

      {/* 2. Our Story Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image */}
          <div className="lg:w-1/2 relative">
             <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Our Journey" 
              className="rounded-3xl shadow-lg w-full object-cover h-[400px]"
            />
            {/* Decorative leaf */}
            <svg className="absolute -top-6 -left-6 w-12 h-12 text-[#176B50] opacity-30" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          </div>

          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-[#D98243]"></div>
              <span className="text-[#D98243] font-semibold uppercase tracking-wider text-sm">Our Story</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#17352B]">
              The Journey of FAQiRi
            </h2>
            <div className="space-y-4 text-[#65766D] leading-relaxed mb-8">
              <p>
                FAQiRi was born from a simple idea: to make online shopping easier, smarter and more enjoyable. We started with a passion for innovation and a commitment to our customers, and today, we're proud to be a growing online store you can rely on.
              </p>
              <p>
                فقیری؛ با نگاهی نو به تجارت، برای خریدی آسان‌تر و مطمئن‌تر. فعالیت خود را در سال ۲۰۲۲ با هدف خدمت‌رسانی به مردم آغاز کرد و در تاریخ ۲۹ نوامبر ۲۰۲۴ هویت مستقل خود را معرفی نمود. در سال ۲۰۲۶ با رویکردی تازه، تمرکز خود را بر تجارت آنلاین و عرضه محصولات متنوع گذاشته است.
              </p>
            </div>
            <button className="border border-[#176B50] text-[#176B50] px-8 py-3 rounded-full font-medium hover:bg-[#176B50] hover:text-white transition-colors flex items-center gap-2">
              Learn More
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Values / Features Cards (Using bg-surface) */}
      <section className="bg-[#EBF0E8] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
             <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-[#D98243]"></div>
              <span className="text-[#D98243] font-semibold uppercase tracking-wider text-sm">Our Values</span>
              <div className="h-px w-8 bg-[#D98243]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#17352B]">What Makes FAQiRi Special?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Innovation', desc: 'Always bringing something new.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
              { title: 'Customer First', desc: 'Your happiness is our priority.', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
              { title: 'Reliability', desc: 'Shop with complete confidence.', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
              { title: 'A Better Tomorrow', desc: 'Together for a more sustainable world.', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064' },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#DFE9DF] p-8 rounded-3xl text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 mx-auto bg-white rounded-full flex items-center justify-center mb-6 text-[#176B50] shadow-sm">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                </div>
                <h3 className="text-xl font-bold text-[#17352B] mb-3">{item.title}</h3>
                <p className="text-[#65766D] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-[#176B50] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
          
          <div className="md:w-1/2 relative z-10">
            <h2 className="text-3xl font-bold text-white mb-3">Join the FAQiRi Family</h2>
            <p className="text-[#EBF0E8]">Be the first to know about new products, special offers and more!</p>
          </div>
          
          <div className="md:w-1/2 w-full relative z-10">
            <form className="flex w-full bg-white rounded-full p-1.5 shadow-lg">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="flex-1 bg-transparent px-6 py-3 outline-none text-[#17352B]"
              />
              <button 
                type="submit" 
                className="bg-[#D98243] hover:bg-[#c47235] text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors shrink-0"
              >
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}