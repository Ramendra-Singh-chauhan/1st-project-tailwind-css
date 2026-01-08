import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='bg-white items-center flex gap-6 px-11 h-[90vh] pb-20'>
       <LeftContent/>
       <RightContent users={props.users} />

    </div>
  )
}

export default Page1Content
