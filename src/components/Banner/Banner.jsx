import React from 'react';
import bannerImg1 from '../../assets/vector1.png'
import bannerImg2 from '../../assets/vector2.png'
const dualBackgroundStyle = {
    backgroundImage: `url('${bannerImg1}'), url('${bannerImg2}')`,
    backgroundPosition: 'left bottom, right bottom',
    backgroundRepeat: 'no-repeat, no-repeat'
};

const Banner = ({inProgress, resolved}) => {
    return (
        <div className='bg-[#F5F5F5]'>
            <div className='max-w-[1600px] mx-auto py-6 md:py-20 px-4 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6'>
                <div className="flex-1 rounded-xl w-full md:h-[250px] text-white bg-gradient-to-r from-[#632EE3] from-0% to-[#9F62F2] to-100%">
                    <div className='w-full h-full flex flex-col justify-center items-center py-20' style={dualBackgroundStyle}>
                        <h2 className='text-2xl mb-2'>In-Progress</h2>
                        <p className='text-6xl font-semibold'>{inProgress}</p>
                    </div>
                </div>
                <div className="flex-1 rounded-xl w-full md:h-[250px] text-white bg-gradient-to-r from-[#54CF68] from-0% to-[#00827A] to-100%">
                    <div className='w-full h-full flex flex-col justify-center items-center py-20' style={dualBackgroundStyle}>
                        <h2 className='text-2xl mb-2'>Resolved</h2>
                        <p className='text-6xl font-semibold'>{resolved}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;