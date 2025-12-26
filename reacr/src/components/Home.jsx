import React from 'react'
import Stats from './Stats'
import Table from './Table'
function Home() {
  return (
    <div className='flex flex-col justify-between  mt-5'>
        <Stats />
        <Table/>
    </div>
  )
}

export default Home