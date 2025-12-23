import React from 'react'
import Section1 from './components/section1/section1';
import Section2 from './components/section2/section2';

const App = () => {
  const user=[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
      intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, facere veniam sapiente vitae laboriosam rem!',
      color:'blue',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Asperiores perspiciatis, tempore quibusdam ut quod beatae.',
      color:'red',
      tag:'Underserved'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661546527475-6663e10549f0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis nam culpa eaque doloremque deleniti id.',
      color:'green',
      tag:'Underbanked'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo dolor adipisci porro nisi ea dolores!',
      color:'hotpink',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661409046057-7321471c43a2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae totam, nam expedita perspiciatis saepe dicta!',
      color:'black',
      tag:'Satisfied'
    },
  ]
  return (
    <div>
      <Section1 user={user} />
      <Section2/>
    </div>
  )
}

export default App
