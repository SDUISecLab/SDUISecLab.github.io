import assert from 'node:assert/strict'
import test from 'node:test'
import { papersForGroup } from '../utils/paperGroup.mjs'

test('only the first author determines the group, even for alumni and previously tagged papers', () => {
	const paper = { authors: 'Yilin Li, Xiangpu Song', group: 1, groups: [1] }
	const years = [{ year: '2026', children: [paper] }]
	const members = [
		{ name: 'Yilin Li', group: '2', category: 'Alumni' },
		{ name: 'Xiangpu Song', group: 1 },
	]
	assert.deepEqual(papersForGroup(years, members, 1), [])
	assert.deepEqual(papersForGroup(years, members, 2), [paper])
	members[0].group = 3
	assert.deepEqual(papersForGroup(years, members, 2), [])
	assert.deepEqual(papersForGroup(years, members, 3), [paper])
})

test('author punctuation, spacing and case do not affect matches or publication order', () => {
	const members = [{ name: 'Yu Wang', group: 1 }]
	const latest = [{ authors: ' YU  Wang*，Li Wang' }, { authors: 'Yu Wang,Li Wang' }]
	const earlier = [{ authors: 'Yu Wang† and Li Wang' }, { authors: 'Yu Wang' }]
	const years = [{ year: '2026', children: latest }, { year: '2025', children: earlier }]
	assert.deepEqual(papersForGroup(years, members, 1), [...latest, ...earlier])
})

test('missing, unassigned and ambiguous first authors never fall back to another author', () => {
	const members = [
		{ name: 'Li Wang', group: 3 },
		{ name: 'Libo Chen', group: 0 },
		{ name: 'Shanqing Guo', group: -1 },
		{ name: 'Yu Wang', group: 1 },
		{ name: 'Yu Wang', group: 2 },
	]
	const children = [
		{}, { authors: '' }, { authors: 'Unknown, Li Wang', group: 3 },
		{ authors: 'Libo Chen, Li Wang' }, { authors: 'Shanqing Guo' }, { authors: 'Yu Wang' },
	]
	for (const groupId of [-1, 0, 1, 2, 3]) {
		assert.deepEqual(papersForGroup([{ children }], members, groupId), [])
	}
})
