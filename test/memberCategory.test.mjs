import assert from 'node:assert/strict'
import test from 'node:test'
import { memberCategory, prepareMembers } from '../utils/memberCategory.mjs'

test('students without a saved category move to Alumni on July 1 of their graduation year', () => {
	for (const [graduationYear, category] of [[2029, 'Master Student'], [2030, 'PhD Student']]) {
		const student = { enrollmentYear: 2026, graduationYear }
		assert.equal(memberCategory(student, new Date(graduationYear - 1, 11, 31)), category)
		assert.equal(memberCategory(student, new Date(graduationYear, 5, 30, 23, 59, 59)), category)
		assert.equal(memberCategory(student, new Date(graduationYear, 6, 1)), 'Alumni')
		assert.equal(memberCategory(student, new Date(graduationYear + 1, 0, 1)), 'Alumni')
	}
})

test('study duration overrides the saved student category', () => {
	const now = new Date(2028, 0, 1)
	const student = { category: 'PhD Student', enrollmentYear: 2026, graduationYear: 2029 }
	assert.equal(memberCategory(student, now), 'Master Student')
	assert.equal(memberCategory({ enrollmentYear: '2026', graduationYear: '2031' }, now), 'PhD Student')
	assert.equal(student.category, 'PhD Student')
})

test('permanent roles ignore dates and alumni may have no enrollment year', () => {
	const now = new Date(2026, 0, 1)
	for (const category of ['Professor', 'Postdoctoral Researcher']) {
		assert.equal(memberCategory({ category, enrollmentYear: 2021, graduationYear: 2025 }, now), category)
	}
	assert.equal(memberCategory({ enrollmentYear: null, graduationYear: 2025 }, now), 'Alumni')
	assert.equal(memberCategory({ category: 'Master Student', graduationYear: null }, now), 'Master Student')
})

test('earlier cohorts come first and ties use numeric IDs without changing the source', () => {
	const members = [
		{ id: 4, enrollmentYear: 2026, graduationYear: 2029 },
		{ id: '32', enrollmentYear: '2025', graduationYear: 2028 },
		{ id: 60, enrollmentYear: 2024, graduationYear: 2027 },
		{ id: '9', enrollmentYear: 2025, graduationYear: 2028 },
	]
	const result = prepareMembers(members, new Date(2026, 11, 1))
	assert.deepEqual(result.map(item => item.id), [60, '9', '32', 4])
	assert.deepEqual(members.map(item => item.id), [4, '32', 60, '9'])
	assert.ok(result.every(item => item.category === 'Master Student'))
})

test('staff come first and missing enrollment years sort last, including after graduation', () => {
	const members = [
		{ id: 10, category: 'Alumni', enrollmentYear: null },
		{ id: 40, enrollmentYear: 2026, graduationYear: 2029 },
		{ id: 3, category: 'Alumni' },
		{ id: 17, category: 'Postdoctoral Researcher' },
		{ id: 1, category: 'Professor' },
	]
	const result = prepareMembers(members, new Date(2029, 6, 1))
	assert.deepEqual(result.map(item => item.id), [1, 17, 40, 3, 10])
	assert.equal(result[2].category, 'Alumni')
})
