import { useEffect, useState } from "react";



export function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(url, {
                    method: 'GET',
                    signal: controller.signal,
                })
             
                const {data:apiData}=await res.json()
                setData(apiData)
                setLoading(false)

            } catch (error) {

            }
        }
        fetchData()
        // return ()=>controller.abort()
    }, [])
    return {data,loading,error}


} 