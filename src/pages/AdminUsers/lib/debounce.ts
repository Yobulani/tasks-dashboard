import { useState, useEffect } from 'react'

export const useDebounce = <T>(value: T, ms: number) => {
	const [debouncedValue, setDebouncedValue] = useState<T>(value)

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			setDebouncedValue(value)
		}, ms)

		return () => clearTimeout(timeoutId)
	}, [ms, value])

	return debouncedValue
}
