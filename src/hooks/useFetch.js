import { useState, useEffect } from 'react'

export default function useFetch(path, options) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(path))
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!path) return
    let mounted = true
    setLoading(true)
    setError(null)

    const apiBase = import.meta.env.VITE_API_BASE || ''
    const url = path.startsWith('http') ? path : `${apiBase}${path}`

    fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText || 'Fetch error')
        return res.json()
      })
      .then((json) => { if (mounted) setData(json) })
      .catch((err) => { if (mounted) setError(err) })
      .finally(() => { if (mounted) setLoading(false) })

    return () => { mounted = false }
  }, [path, JSON.stringify(options)])

  return { data, loading, error }
}
