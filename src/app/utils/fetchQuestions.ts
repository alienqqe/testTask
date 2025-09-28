const url = 'https://opentdb.com/api.php?amount=50'

export const fetchQuestions = async () => {
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error('Error while requesting data')
  }

  const data = await res.json()
  return data.results
}
