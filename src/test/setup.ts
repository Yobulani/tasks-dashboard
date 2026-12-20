import '@testing-library/jest-dom/vitest'
import { configure } from '@testing-library/react'

configure({
	getElementError: message => {
		const error = new Error(message ?? undefined)
		error.name = 'TestingLibraryElementError'
		return error
	}
})
