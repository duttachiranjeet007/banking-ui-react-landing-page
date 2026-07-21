import React from 'react'
import { MoveRight } from "lucide-react";

const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between' >
            <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-xl font-semibold'> {props.id+1}  </h2>
            <div>
                <p className='text-xl leading-relaxed text-white mb-14 text-shadow-2xs '>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, eos libero. Et impedit earum ut.
                </p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-semibold px-7 py-2 rounded-full'>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full'> <MoveRight /> </button>
                </div>
            </div>

        </div>
    )
}

export default RightCardContent
