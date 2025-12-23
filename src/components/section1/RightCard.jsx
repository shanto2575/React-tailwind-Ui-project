import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='h-full shrink-0 w-90 relative overflow-hidden '>
            <img className='h-full  rounded-4xl object-cover ' src={props.img} alt=''/>
            <RightCardContent id={props.id} tag={props.tag} intro={props.intro} color={props.color}/>
        </div>
    )
}

export default RightCard