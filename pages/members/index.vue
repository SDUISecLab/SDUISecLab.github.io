<template>
	<div class="product mb-16">
		<div class="al-container md:mt-9">
			<div class="md:flex">
				<div class="md:w-1/5 mb-8">
					<ul class="category-ul">
						<li class="mb-2 mr-3 hover:underline cursor-pointer" :class="{'active':categoryIndex===index}" v-for="(item,index) in categories" @click="categoryIndex = index" :key="item.id">
							{{item.name}}
						</li>
					</ul>
				</div>
				<div class="md:w-4/5 md:ml-14">
					<h2 class="md:text-3xl md:mb-2" style="color: #333; font-style: italic; font-weight: 600;">{{categoryName}}</h2>
					<div class="grid grid-cols-2 md:grid-cols-2 gap-10 mt-10">
						<component
							:is="item.url ? 'a' : 'div'"
							v-for="item in productList"
							:key="item.id"
							class="flex items-center member-item"
							:class="{'member-item-link': item.url}"
							:href="item.url || undefined"
							:target="item.url ? '_blank' : undefined"
							:rel="item.url ? 'noopener noreferrer' : undefined"
						>
							<img class="img" :src="item.image" :title="item.title" :alt="item.title">
							<div class="ml-6">
								<p class="mt-2 font-bold text-lg name" :class="{'name-link': item.url}">{{item.name}}</p>
								<p class="mt-2">{{item.category}}</p>
								<p class="mt-2" v-if="item.email">{{item.email}}</p>
								<p class="mt-2" v-if="item.location">{{item.location}}</p>
							</div>
						</component>
					</div>
				</div>	
			</div>
		</div>
	</div>
</template>

<script setup>
	import { getMemberData } from '~/utils/labData'

	const categoryIndex = ref(0)
	const categories = ref([])
	const members = ref([])
	const categoryName = computed(() => categories.value[categoryIndex.value]?.name)
	const productList = computed(() => members.value.filter(item => item.category === categoryName.value))

	onMounted(async () => {
		const data = await getMemberData()
		categories.value = data.categories
		members.value = data.members
	})
</script>

<style lang="scss" scoped>
	.name{
		color: #52adc8;
		font-size: 1.5rem;
	}
	.name-link{
		text-decoration: underline;
	}
	.member-item{
		color: inherit;
		text-decoration: none;
	}
	.member-item-link{
		cursor: pointer;
	}
	.img{
		width: 120px;
		border-radius: 50%;
		overflow: hidden;
	}
	.category-ul{
		display: flex;
		flex-wrap: wrap;
		flex-direction: column;
		li{
			cursor: pointer;
			padding:0.3rem 1rem;
			border-radius: 5px;
			margin-bottom: 20px;
		}
		.active{
			background-color: $primary-color;
			color: #fff;
		}
	}
</style>
