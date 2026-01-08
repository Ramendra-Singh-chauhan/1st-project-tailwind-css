
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {

  //using props for card reuseability
  const users=[
     {
       img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
       intro:'This project focuses on solving real-life problems using simple technology to improve efficiency, accuracy, and overall user experience.',
       tag:'Satisfied',
       color:'green'
     },
     {
       img:'https://images.unsplash.com/photo-1573748616237-0ae070127575?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       intro:'The aim of this project is to develop an innovative solution that saves time, reduces errors, and enhances productivity.',
       tag:'Underserved',
       color:'yellow'

     },
     {
       img:'https://plus.unsplash.com/premium_photo-1661722474131-c068da09e132?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       intro:'This presentation introduces a smart system designed to simplify tasks, minimize manual work, and provide reliable results efficiently.',
       tag:'Underbanked',
       color:'light-green'

     }
  ]
  return (
    <div className>
      <Section1 users={users}/>
      <Section2/>
      
    </div>
  )
}

export default App
