import { useEffect, useState } from 'react'
import API from '../api/api'

function Projects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await API.get('/projects')

      setProjects(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className='py-20 px-10 bg-gray-100'>
      <h2 className='text-4xl font-bold text-center mb-12'>Projects</h2>

      <div className='grid md:grid-cols-3 gap-8'>
        {projects.map((project) => (
          <div
            key={project._id}
            className='rounded-xl overflow-hidden shadow-lg'
          >
            <img
              src={project.image}
              alt='project'
              className='h-72 w-full object-cover'
            />

            <div className='bg-white p-5'>
              <h3 className='text-2xl font-bold'>{project.title}</h3>

              <p className='mt-2'>{project.location}</p>

              <p className='mt-2 text-gray-600'>
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects