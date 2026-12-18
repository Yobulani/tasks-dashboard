export const formatName = (
	name: { firstName: string; lastName: string } | undefined | null,
	short: boolean = false
) => {
	if (!name) {
		return ''
	}

	const filtered = [name.firstName, name.lastName].filter(Boolean)

	return short
		? filtered.map(item => item.charAt(0).toLocaleUpperCase()).join('')
		: filtered.join(' ')
}
