<template>
	<div class="al-container groups" lang="en">
		<section v-for="item in groups" :key="item.id" class="group-row">
			<div class="group-copy">
				<h3 class="title">
					<NuxtLink :to="`/group/${item.id}`">{{ item.title }}</NuxtLink>
				</h3>
				<div class="overview">
					<img width="26" src="@/assets/images/C1_icon_07-483.png" alt="">
					Overview
				</div>
				<p class="group-overview">{{ item.desc }}</p>
			</div>
			<NuxtLink class="illustration" :to="`/group/${item.id}`">
				<img :src="item.image" :alt="item.title">
			</NuxtLink>
		</section>
	</div>
</template>

<script setup>
	const groups = ref([])
	onMounted(async () => {
		const res = await fetch('/groups.json')
		groups.value = await res.json()
	})
</script>

<style scoped>
.groups {
	width: min(100% - 2.5rem, 75rem);
	padding-block: clamp(2.5rem, 5vw, 5rem);
}

.group-row {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1.75rem;
}

.group-row + .group-row {
	margin-top: clamp(3.5rem, 7vw, 6rem);
}

.title {
	padding-left: 0.85rem;
	border-left: 6px solid #17e5e0;
	color: #12205b;
	font-size: clamp(1.3rem, 2.2vw, 1.6rem);
	font-weight: bold;
	line-height: 1.35;
	text-wrap: balance;
}

.overview {
	display: flex;
	align-items: center;
	gap: 0.35rem;
	margin: 1.25rem 0 0.6rem;
	color: #087b80;
	font-weight: 600;
}

.illustration {
	width: min(80%, 20rem);
}

.illustration img {
	width: 100%;
	height: auto;
	border-radius: 0.75rem;
}

@media (min-width: 992px) {
	.group-row {
		flex-direction: row;
		gap: clamp(3rem, 6vw, 5rem);
	}

	.group-row:nth-child(even) {
		flex-direction: row-reverse;
	}

	.group-copy {
		flex: 1;
	}

	.illustration {
		width: min(36%, 24rem);
	}
}
</style>
