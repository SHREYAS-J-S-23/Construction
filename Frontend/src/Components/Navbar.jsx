import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-black text-white px-8 py-5 flex justify-between items-center'>
      <h1 className='text-3xl font-bold text-yellow-400'>BuildPro</h1>

      <div className='flex gap-6'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/services'>Services</Link>
        <Link to='/projects'>Projects</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar