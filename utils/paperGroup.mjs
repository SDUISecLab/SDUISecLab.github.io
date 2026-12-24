function normalizeName(name) {
	if (typeof name !== 'string') return ''
	return name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase()
}

function firstAuthor(authors) {
	if (typeof authors !== 'string') return ''
	const [first] = authors.split(/[,，]|\s+and\s+/i, 1)
	return normalizeName(first).replace(/\s*[*†‡]+$/, '')
}

export function papersForGroup(years, members, groupId) {
	if (!Number.isInteger(groupId) || groupId <= 0) return []

	const groupsByName = new Map()
	for (const member of members) {
		const name = normalizeName(member.name)
		if (!name) continue
		const group = Number(member.group)
		// A shared name is usable only when all matching members have the same group.
		if (!groupsByName.has(name)) groupsByName.set(name, group)
		else if (groupsByName.get(name) !== group) groupsByName.set(name, null)
	}

	return years.flatMap(({ children }) =>
		children.filter(paper => groupsByName.get(firstAuthor(paper.authors)) === groupId)
	)
}
