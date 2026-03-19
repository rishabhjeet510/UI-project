import React from 'react'
import RightCard from './RightCard'

const Rightcontent = (props) => {
  return (
    <div className='p-6 h-full flex flex-nowrap gap-10 w-2/3'>
      {props.users.map((elem,idx) => {
        return <RightCard key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag}/>
      })}
    </div>
  )
}

export default Rightcontent