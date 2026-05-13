function Hero() {
  return (
    <section
      className='h-screen bg-cover bg-center flex items-center justify-center text-white'
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070')",
      }}
    >
      <div className='bg-black/60 p-10 rounded-xl text-center'>
        <h1 className='text-6xl font-bold mb-6'>We Build Your Dream</h1>

        <p className='text-xl mb-6'>
          Professional Construction & Engineering Services
        </p>

        <button className='bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold'>
          Get Started
        </button>
      </div>
    </section>
  )
}

export default Hero