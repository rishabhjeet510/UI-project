import React from 'react'

const RightCardContent = (props) => {
    return (
        <div>
            <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
                <h2 className='rounded-full items-center justify-center bg-white h-8 w-8 text-2xl flex font-bold mb-0 '>{props.id+1}</h2>
                <div >
                    <p className='text-shadow-3xs text-lg leading-relaxed text-gray-50 mb-14'>{props.intro}</p>
                    <div className='flex justify-between'>
                        <button className='bg-blue-600 rounded-full font-medium  px-8 py-2 text-white '>{props.tag}</button>
                        <button className='bg-blue-600 h-10 w-10 px-3 py-2 rounded-full text-white'><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default RightCardContent
