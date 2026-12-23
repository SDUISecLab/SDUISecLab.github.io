import { prepareMembers } from './memberCategory.mjs'

const dataVersion = Date.now()
const paperFileCache = new Map()
let paperIndexPromise

const fetchJson = async (path) => {
	const separator = path.includes('?') ? '&' : '?'
	const response = await fetch(`${path}${separator}v=${dataVersion}`, { cache: 'no-store' })
	if (!response.ok) {
		throw new Error(`Failed to load ${path}: HTTP ${response.status}`)
	}
	return response.json()
}

const validateFiles = (index, path) => {
	if (!index || !Array.isArray(index.files)) {
		throw new TypeError(`${path} must contain a "files" array`)
	}
	for (const file of index.files) {
		if (typeof file !== 'string' || !file.endsWith('.json') || file.includes('/')) {
			throw new TypeError(`Invalid data filename in ${path}: ${String(file)}`)
		}
	}
	return index.files
}

const fileStem = (file) => file.replace(/\.json$/, '')

export const getMemberData = async () => {
	const { category, member } = await fetchJson('/members.json')
	if (!Array.isArray(category) || !Array.isArray(member)) {
		throw new TypeError('/members.json must contain category and member arrays')
	}

	return {
		categories: category,
		members: prepareMembers(member),
	}
}

const loadPaperIndex = async () => {
	if (!paperIndexPromise) {
		paperIndexPromise = fetchJson('/data/papers/index.json').then((index) =>
			validateFiles(index, '/data/papers/index.json')
				.map((file) => ({ file, year: fileStem(file) }))
				.sort((left, right) => Number(right.year) - Number(left.year))
		)
	}
	return paperIndexPromise
}

const loadPaperFile = async (entry) => {
	if (!paperFileCache.has(entry.file)) {
		const request = fetchJson(`/data/papers/${encodeURIComponent(entry.file)}`)
			.then((papers) => {
				if (!Array.isArray(papers)) throw new TypeError(`${entry.file} must contain a JSON array`)
				return papers
			})
		paperFileCache.set(entry.file, request)
	}
	return paperFileCache.get(entry.file)
}

export const getPaperYears = async () => {
	const years = await loadPaperIndex()
	return years.map(({ year }) => year)
}

export const getPapersByYear = async (year) => {
	const years = await loadPaperIndex()
	const entry = years.find((item) => item.year === String(year))
	if (!entry) return []

	const papers = await loadPaperFile(entry)
	return papers.map((paper) => ({ ...paper }))
}

export const getAllPapers = async () => {
	const years = await loadPaperIndex()
	return Promise.all(years.map(async (entry) => ({
		year: entry.year,
		children: (await loadPaperFile(entry)).map((paper) => ({ ...paper })),
	})))
}

export const getRecentPapers = async (limit) => {
	const years = await loadPaperIndex()
	const papers = []

	for (const entry of years) {
		const yearlyPapers = await loadPaperFile(entry)
		for (const paper of yearlyPapers) {
			papers.push({ ...paper, date: entry.year })
			if (papers.length >= limit) return papers
		}
	}

	return papers
}
