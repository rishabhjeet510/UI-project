import Leftcontent from './leftcontent'
import Righcontent from './Righcontent'

const Maincontent = (props) => {
  return (
    <div className='px-18 flex items-center gap-20 h-[90vh] py-6'>
        <Leftcontent />
        <Righcontent users={props.users}/>  
    </div>
  )
}

export default Maincontent
