import React from 'react'
import Header from '../components/Header'
import Steps from '../components/Steps'
import Dsecription from '../components/Dsecription'
import Testimonials from '../components/Testimonials'
import GenerateBtn from '../components/GenerateBtn'

const Home = () => {
  return (
    <div>
      <Header/>
      <Steps/>
      <Dsecription/>
      <Testimonials/>
      <GenerateBtn/>
    </div>
  )
}

export default Home
