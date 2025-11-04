
function Buttons({btn, handleClick}) {

  
  return (
  <>
      <div className='flex flex-wrap items-center justify-center gap-2.5 w-xs'>

  {btn.map((btn, idx) => 
     (
      <div><button onClick={()=>handleClick(btn)} className='h-15 w-15 bg-neutral-50 rounded-full text-3xl shadow-xl' value={btn}>{btn}</button></div>
    

    ))}
    </div>
  </>
  )
}

export default Buttons
