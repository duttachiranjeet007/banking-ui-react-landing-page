import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'


const Page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 flex h-[90vh] items-center gap-10'>

      <LeftContent />
      <RightContent users={props.users}/>

    </div>
  )
}

export default Page1Content
