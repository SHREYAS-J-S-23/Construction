import { useState } from 'react'
import API from '../api/api'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await API.post('/contact', formData)

      console.log(res.data)

      alert('Message Sent Successfully')

      setFormData({
        name: '',
        email: '',
        message: '',
      })
    } catch (error) {
      console.log(error)

      alert('Something went wrong')
    }
  }

  return (
    <section className='py-20 px-10 bg-white'>
      <h2 className='text-4xl font-bold text-center mb-12'>Contact Us</h2>

      <form
        onSubmit={handleSubmit}
        className='max-w-2xl mx-auto flex flex-col gap-5'
      >
        <input
          type='text'
          name='name'
          placeholder='Your Name'
          value={formData.name}
          className='border p-4 rounded-lg'
          onChange={handleChange}
        />

        <input
          type='email'
          name='email'
          placeholder='Your Email'
          value={formData.email}
          className='border p-4 rounded-lg'
          onChange={handleChange}
        />

        <textarea
          name='message'
          placeholder='Message'
          rows='5'
          value={formData.message}
          className='border p-4 rounded-lg'
          onChange={handleChange}
        ></textarea>

        <button className='bg-yellow-400 py-4 rounded-lg font-bold'>
          Send Message
        </button>
      </form>
    </section>
  )
}

export default Contact