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
						<article class="leading-9 flex justify-between items-center  info">
							<p class="md:w-4/5 md:mr-10" style="margin-bottom: 15px;">{{groupInfo?.desc}}</p>
							<img class="md:w-1/5" :src="groupInfo?.image" alt="">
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
									<strong>{{paper.title}}</strong>, Accepted by {{paper.conference}}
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

	const groupId = Number(useRoute().params.id)
	const groupInfo = ref({})
	const membersList = ref([])
	const papersList = ref([])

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
			const { members } = await getMemberData()
			membersList.value = members.filter(item => Number(item.group) === -1 || Number(item.group) === groupId)
		} catch (error) {
			console.error('获取成员列表失败:', error)
		}
	})

	onMounted(async () => {
		try {
			const papers = await getAllPapers()
			papersList.value = papers.flatMap(({ children }) =>
				children.filter(item => Number(item.group) === groupId)
			)
		} catch (error) {
			console.error('获取论文列表失败:', error)
		}
	})
</script>

<style lang="scss" scoped>
	.info{
		text-indent: 2em;color: #555;
		border: 1px solid #ddd; 
		padding: 1rem; 
		border-radius: 8px;
		box-sizing: border-box;
	}
	// .name{
	// 	color: #52adc8;
	// 	font-size: 1.25em;
	// 	text-decoration: underline;
	// 	margin-top: 0.5em;
	// 	margin-bottom: 0.25em;
	// 	line-height: 1.2;
	// }
</style>
