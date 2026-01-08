import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-73 bg-red-400 rounded-4xl'>
      <img className='h-full object-cover w-full ' src={props.img} alt="" />
      <RightCardContent tag={props.tag} intro={props.intro} id={props.id}/>
    </div>

  )
}

export default RightCard
