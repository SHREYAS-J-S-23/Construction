import { useEffect, useState } from 'react'
import API from '../api/api'

function Services() {
  const [services, setServices] = useState([])

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const res = await API.get('/services')

      setServices(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className='py-20 px-10 bg-white'>
      <h2 className='text-4xl font-bold text-center mb-12'>Our Services</h2>

      <div className='grid md:grid-cols-3 gap-8'>
        {services.map((service) => (
          <div
            key={service._id}
            className='bg-gray-100 rounded-xl overflow-hidden shadow-lg'
          >
            <img
              src={service.image}
              alt='service'
              className='h-64 w-full object-cover'
            />

            <div className='p-6'>
              <h3 className='text-2xl font-bold'>{service.title}</h3>

              <p className='mt-3'>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services