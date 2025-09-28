'use client'
import { useQuery } from '@tanstack/react-query'
import React, { useMemo, useState } from 'react'
import { fetchQuestions } from '../utils/fetchQuestions'
import { QuestionsType } from '../types/QuestionsType'
import { MoonLoader } from 'react-spinners'
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const Chart = () => {
  const {
    data: questions,
    isLoading,
    error,
    refetch,
    isFetching,
  } = useQuery<QuestionsType[]>({
    queryKey: ['fetchQuestions'],
    queryFn: fetchQuestions,
  })

  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const filteredQuestions: QuestionsType[] = useMemo(
    () =>
      selectedCategory === 'All'
        ? questions ?? []
        : (questions ?? []).filter(
            (item: QuestionsType) => item.category === selectedCategory
          ),
    [selectedCategory, questions]
  )

  const categoriesList = useMemo(
    () => ['All', ...new Set((questions ?? []).map((item) => item.category))],
    [questions]
  )

  const categoryData = useMemo(() => {
    const map: Map<string, number> = new Map()

    filteredQuestions.forEach((item) =>
      map.set(item.category, (map.get(item.category) || 0) + 1)
    )

    // convert to the array of objects, because recharts doesnt accept the map
    return Array.from(map.entries()).map(([category, count]) => ({
      category,
      count,
    }))
  }, [filteredQuestions])

  const difficultyData = useMemo(() => {
    const counts = new Map<string, number>()

    filteredQuestions.forEach((q) => {
      counts.set(q.difficulty, (counts.get(q.difficulty) || 0) + 1)
    })

    // convert to the array of objects, because recharts doesnt accept the map
    return Array.from(counts.entries()).map(([difficulty, count]) => ({
      difficulty,
      count,
    }))
  }, [filteredQuestions])

  if (isLoading || isFetching)
    return (
      <div className='flex justify-center items-center flex-col w-screen h-screen  '>
        <MoonLoader color='#59c01c' />
      </div>
    )
  if (error || !questions) return <div>Error loading questions</div>

  return (
    <div className='p-3 mt-5 flex justify-center items-center flex-col w-screen text-xl'>
      <h1 className=''>Questions Visualisation</h1>

      <button
        onClick={() => refetch()}
        className='mb-6 mt-6 px-6 py-2 rounded-lg font-semibold bg-black text-white flex items-center justify-center gap-2
    transition-all duration-300 shadow-md  hover:bg-gray-800 hover:scale-105 active:scale-95 cursor-pointer'
      >
        Refetch Questions
      </button>

      <div className='flex flex-col items-center sm:items-center gap-2 pt-3 w-full max-w-xs mx-auto'>
        <label className='flex flex-col  items-center sm:items-center gap-2 w-full'>
          <h1 className=' font-xl'>Filter By Category:</h1>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className='mt-2 sm:mt-0 w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
          >
            {categoriesList.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className='w-screen mt-5 text-center '>
        <h1 className='p-5'>Questions by Category</h1>
        <ResponsiveContainer width='100%' height={300}>
          <BarChart data={categoryData}>
            <XAxis dataKey='category' tick={false} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey='count' fill='#8884d8' />
          </BarChart>
        </ResponsiveContainer>

        <h1 className='p-5'>Questions by Difficulty</h1>
        <ResponsiveContainer width='100%' height={300}>
          <BarChart data={difficultyData}>
            <XAxis dataKey='difficulty' />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey='count' fill='#82ca9d' />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Chart
