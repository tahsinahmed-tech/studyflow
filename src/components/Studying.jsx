import React from 'react';

const Studying = () => {
    return (
        <section className='container mx-auto py-[75px] space-y-10 px-4'>
            <div className='max-w-[780px] mx-auto space-y-3 text-center'>
                <h2 className='font-bold text-4xl md:text-5xl text-slate-900'>
                    Studying without a system is exhausting
                </h2>
                <p className='text-slate-500 text-xl md:text-2xl'>
                    You are not lacking discipline. You are lacking a place where your goals turn into today's tasks.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12'>
                {/* Card 1: Goals stay vague */}
                <div className='space-y-4 p-6 bg-white rounded-xl shadow-lg border border-slate-100'>
                    <div className='w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600'>
                        {/* Question Mark Circle Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                    </div>
                    <h2 className='font-bold text-lg text-slate-900'>Goals stay vague</h2>
                    <p className='text-slate-500'>
                        "Get better at math" doesn't tell you what to open your laptop and do this afternoon.
                    </p>
                </div>

                {/* Card 2: Motivation fades fast */}
                <div className='space-y-4 p-6 bg-white rounded-xl shadow-lg border border-slate-100'>
                    <div className='w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600'>
                        {/* Trending Down Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                            <polyline points="17 18 23 18 23 12" />
                        </svg>
                    </div>
                    <h2 className='font-bold text-lg text-slate-900'>Motivation fades fast</h2>
                    <p className='text-slate-500'>
                        Without something to point at, it's hard to tell if this week actually went anywhere
                    </p>
                </div>

                {/* Card 3: Plans live everywhere */}
                <div className='space-y-4 p-6 bg-white rounded-xl shadow-lg border border-slate-100'>
                    <div className='w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600'>
                        {/* Stacked Layers Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 2 7 12 12 22 7 12 2" />
                            <polyline points="2 17 12 22 22 17" />
                            <polyline points="2 12 12 17 22 12" />
                        </svg>
                    </div>
                    <h2 className='font-bold text-lg text-slate-900'>Plans live everywhere</h2>
                    <p className='text-slate-500'>
                        A to-do app, a notes app, a calendar-and none of them talk to each other
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Studying;