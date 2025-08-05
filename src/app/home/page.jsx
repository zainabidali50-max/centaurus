import Navbar from '@/commonComponents/Navbar'
import React from 'react'
import Landing from '@/components/home/Landing'
import Footer from '@/commonComponents/Footer'
// import Table from '@/components/Table'
import Form from '@/components/Form'
import ZainTable from '@/components/ZainTable'
import image1 from '../../../public/images/image1.svg';

import Zainfome from '@/components/Zainfome'


//  mongodb+srv://zain:zain@123@cluster0.yckynzm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
const page = () => {
  return (
    <>
      <Navbar image1={image1} />
      <Landing />
      <ZainTable/>
      {/* <Table /> */}
      <Form/>
      <Zainfome/>
      <Footer />

    </>



  )
}

export default page