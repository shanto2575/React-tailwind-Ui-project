import React from 'react'

const RightCardContent = (props) => {
    return (
        <div className='absolute h-full top-0 flex flex-col justify-between p-3 '>
            <h2 className='bg-white font-bold rounded-full h-10 w-10 flex items-center justify-center text-3xl'>{props.id+1}</h2>
            <div >
                <p className='text-xl font-medium leading-normal text-white  mb-8 p-3'>{props.intro}</p>
                <div  className='flex justify-between items-center mt-5 text-white'>
                    <button style={{backgroundColor:props.color}} className='rounded-full p-3 m-5 '>{props.tag}</button>
                    <button style={{backgroundColor:props.color}} className='rounded-full p-3 w-12 '><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>

    )
}

export default RightCardContent