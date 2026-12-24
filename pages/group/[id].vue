<template>
		<div class="al-container">
			<div class="md:flex mt-20">
				<div class="md:w-1/5 mb-8 flex flex-col items-center">
					<img src="@/assets/images/logo.jpg" alt="" style="margin:0 auto;">
					<p class="md:block mt-6" style="font-size: 22px; font-weight: 600;">ISecLab@SDU</p>
					<p class="hidden md:block text-xs mt-4" style="font-size: 16px; color: grey;">Internet and Security Laboratory</p>
					<p class="hidden md:block text-xs mt-4" style="font-size: 16px; color: grey;">Shandong University</p>
				</div>
				<div class="md:w-4/5">
					<div style="margin-top: 2rem;">
						<div class="flex justify-between mb-6">
							<h2 class="md:text-4xl md:mb-2" style="color: #333;font-weight: 600;">{{groupInfo?.title}}</h2>
						</div>
						<article class="info flex flex-col md:flex-row items-center gap-6 md:gap-10" lang="en">
							<p class="group-overview md:flex-1">{{ groupInfo?.desc }}</p>
							<img class="w-1/2 md:w-1/5 rounded-lg" :src="groupInfo?.image" alt="">
						</article>
					</div>
					<div class="mt-10" v-if="papersList.length > 0">
						<div class="flex justify-between mb-6">
							<div>
								<p class="hidden md:block text-xs md:text-2xl" style="font-style: italic; border-bottom: 2px solid #f2f3f3;">Publications</p>
							</div>
						</div>
						<ol class="list-decimal pl-8">
							<li v-for="(paper, index) in papersList" :key="index" class="mb-4">
								<div>
									<strong>{{paper.title}}</strong>, {{paper.conference}}
									<NuxtLink v-if="paper.arxiv" :to="paper.arxiv" target="_blank"
										class="font-normal no-underline text-orange-400 hover:text-orange-400 hover:underline"> [arxiv]
									</NuxtLink>
									<NuxtLink v-if="paper.code" :to="paper.code" target="_blank"
										class="font-normal no-underline text-orange-400 hover:text-orange-400 hover:underline"> [code]
									</NuxtLink>
								</div>
							</li>
						</ol>
					</div>
					<div class="mt-10" v-if="membersList.length > 0">
						<div class="flex justify-between">
							<div>
								<p class="hidden md:block text-xs md:text-2xl" style="font-style: italic; border-bottom: 2px solid #f2f3f3;">Members</p>
							</div>
						</div>
						<PageSolution :solutionSwiper="membersList"/>
					</div>
				</div>
			</div>
		</div>
</template>

<script setup>
	import { getMemberData, getAllPapers } from '~/utils/labData'
	import { papersForGroup } from '~/utils/paperGroup.mjs'

	const groupId = Number(useRoute().params.id)
	const groupInfo = ref({})
	const members = ref([])
	const paperYears = ref([])
	const membersList = computed(() =>
		members.value.filter(item => Number(item.group) === -1 || Number(item.group) === groupId)
	)
	const papersList = computed(() => papersForGroup(paperYears.value, members.value, groupId))

	onMounted(async () => {
		try {
			const response = await fetch('/groups.json')
			const groups = await response.json()
			groupInfo.value = groups.find(group => Number(group.id) === groupId)
		} catch (error) {
			console.error('获取分组信息失败:', error)
		}
	})

	onMounted(async () => {
		try {
			members.value = (await getMemberData()).members
		} catch (error) {
			console.error('获取成员列表失败:', error)
		}
	})

	onMounted(async () => {
		try {
			paperYears.value = await getAllPapers()
		} catch (error) {
			console.error('获取论文列表失败:', error)
		}
	})
</script>

<style lang="scss" scoped>
	.info {
		border: 1px solid #ddd;
		padding: 1rem;
		border-radius: 8px;
	}
</style>
