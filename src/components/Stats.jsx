import React from 'react';

const Stats = () => {
    return (
        <div className='bg-[#f0f1eb] text-slate-400 text-center py-12'>
            <div className='container mx-auto grid grid-cols-4'>
                <div className=''>
                    <h2 className='font-semibold text-4xl text-[#0e7c66]'>12,400</h2>
                    <p>Students using StudyFlow</p>
                </div>

                <div className=''>
                    <h2 className='font-semibold text-4xl text-[#0e7c66]'>1.2M</h2>
                    <p>tasks checked off</p>
                </div>

                <div className=''>
                    <h2 className='font-semibold text-4xl text-[#0e7c66]'>89%</h2>
                    <p>report better focus </p>
                </div>

                <div className=''>
                    <h2 className='font-semibold text-4xl text-[#0e7c66]'>4.8/5</h2>
                    <p>average rating </p>
                </div>
                
            </div>
        </div>
    );
};

export default Stats;