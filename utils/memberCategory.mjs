const isYear = value => /^\d{4}$/.test(value)
const isStaff = category => category === 'Professor' || category === 'Postdoctoral Researcher'

export function memberCategory({ category, enrollmentYear, graduationYear }, now = new Date()) {
	if (isStaff(category)) return category
	if (!isYear(graduationYear)) return category

	const year = now.getFullYear()
	const month = now.getMonth() + 1
	const graduation = Number(graduationYear)
	if (year > graduation || (year === graduation && month > 6)) return 'Alumni'

	// Keep the recorded category when the study period is unknown or has not started.
	if (!isYear(enrollmentYear) || year < Number(enrollmentYear)) return category
	const duration = graduation - Number(enrollmentYear)
	if (duration === 3) return 'Master Student'
	if (duration > 3) return 'PhD Student'
	return category
}

function enrollmentOrder({ category, enrollmentYear }) {
	if (isStaff(category)) return -1
	return isYear(enrollmentYear) ? Number(enrollmentYear) : Number.MAX_SAFE_INTEGER
}

export function prepareMembers(members, now = new Date()) {
	return members
		.map(item => ({ ...item, category: memberCategory(item, now) }))
		.sort((a, b) => enrollmentOrder(a) - enrollmentOrder(b) || Number(a.id) - Number(b.id))
}
