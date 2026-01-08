import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div id='right' className='h-full flex overflow-x-auto flex-nowrap gap-8 p-5 w-70/100 '>
     {props.users.map(function(elem,index){
      
      return <RightCard key={index} id={index} img={elem.img} tag={elem.tag} color={elem.color} intro={elem.intro} />
     })}
    </div>
  )
}

export default RightContent
