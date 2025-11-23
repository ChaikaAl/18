import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { createTask } from '../features/tasks/tasksSlice'
import { AppDispatch } from '../store'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const TaskNewPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (data: any) => {
    setIsSubmitting(true)
    await dispatch(createTask({ ...data, completed: false }))
    setIsSubmitting(false)
    navigate('/tasks')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/tasks" className="text-gray-500 hover:text-gray-700">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Новая задача</h1>
      </div>

      <div className="bg-white shadow sm:rounded-lg p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Заголовок
            </label>
            <div className="mt-1">
              <input
                {...register('title', { required: 'Заголовок обязателен' })}
                type="text"
                id="title"
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md border p-2"
                placeholder="Например: Купить продукты"
              />
            </div>
            {errors.title && (
              <p className="mt-2 text-sm text-red-600">{errors.title.message as string}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Описание
            </label>
            <div className="mt-1">
              <textarea
                {...register('description')}
                id="description"
                rows={4}
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md border p-2"
                placeholder="Детали задачи..."
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="animate-spin h-5 w-5" /> : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskNewPage
