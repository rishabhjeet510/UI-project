import React from 'react'
import Navbar from './Navbar'
import Maincontent from './maincontent'

const Section1 = (props) => {
  return (
    <div >
      <Navbar />
      <Maincontent users={props.users}/>   
    </div>
  )
}

export default Section1
