import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTasks, setFilter, setSearch } from '../features/tasks/tasksSlice'
import { AppDispatch, RootState } from '../store'
import { Task } from '../types'
import { Link } from 'react-router-dom'
import { Plus, Search, Loader2, Filter } from 'lucide-react'
import clsx from 'clsx'

const TasksPage = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { items, isLoading, error, filter, search } = useSelector((state: RootState) => state.tasks)

  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const filteredTasks = items.filter((task: Task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'completed' ? task.completed :
      !task.completed
    return matchesSearch && matchesFilter
  })

  if (error) {
    return <div className="text-red-500">Ошибка: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Список задач</h1>
        <Link
          to="/tasks/new"
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Создать задачу
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
            placeholder="Поиск задач..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => dispatch(setFilter(e.target.value as any))}
            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 border pl-2 pr-8"
          >
            <option value="all">Все</option>
            <option value="active">В процессе</option>
            <option value="completed">Выполненные</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin h-8 w-8 text-indigo-600" />
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {filteredTasks.length === 0 ? (
              <li className="px-6 py-4 text-center text-gray-500">Задач не найдено</li>
            ) : (
              filteredTasks.map((task) => (
                <li key={task.id}>
                  <Link to={`/tasks/${task.id}`} className="block hover:bg-gray-50">
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center truncate">
                            <div className={clsx(
                                "flex-shrink-0 h-4 w-4 rounded border",
                                task.completed ? "bg-green-500 border-green-500" : "border-gray-300"
                            )} />
                            <p className={clsx(
                                "ml-3 text-sm font-medium truncate",
                                task.completed ? "text-gray-500 line-through" : "text-indigo-600"
                            )}>
                                {task.title}
                            </p>
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className={clsx(
                            "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                            task.completed ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                          )}>
                            {task.completed ? 'Выполнено' : 'В процессе'}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {task.description}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>
                            Создано: {new Date(task.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TasksPage
