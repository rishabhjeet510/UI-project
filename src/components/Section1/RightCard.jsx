import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full overflow-hidden relative w-68 rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <RightCardContent intro={props.intro} id={props.id} tag={props.tag} />
    </div>
  )
}

export default RightCard
