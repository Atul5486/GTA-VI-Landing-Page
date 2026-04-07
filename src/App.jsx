import React from 'react'
import Layouts from './layouts/Layouts'
const App = () => {
  return (
    <>
      <div className="relative z-10">
     <Layouts />
        {/* Add margin-top equal to the Layouts height */}
        <div className="mt-[200vh] w-full h-screen bg-red-300">
        
        </div>
      </div>
    </>
  )
}

export default App