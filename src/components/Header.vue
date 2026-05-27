<script setup>
import { useDataStore } from "@/composables/useDataStore";
import { useTheme } from "@/composables/useTheme";

const store = useDataStore();
const { toggleTheme } = useTheme();
</script>

<template>
	<header class="header">
		<div class="container">
			<div class="header__inner">

				<div class="header__logo">AIRESTO | {{ store.data?.restaurant?.restaurant_name }}</div>

				<div class="header__actions">
					<div class="header__search">
						<input class="header__search-input" type="text" placeholder="Поиск по имени" />

						<span class="header__search-icon">
							<i class="icon icon-search"></i>
						</span>
					</div>

					<button class="header__theme-btn header__btn" @click="toggleTheme" aria-label="Переключить тему">
						<i class="icon icon-theme"></i>
					</button>

					<button class="header__logout-btn header__btn">
						<i class="icon icon-close"></i>

						Выйти
					</button>
				</div>

			</div>
		</div>
	</header>
</template>

<style>
.header {
	padding: 8px 0;
	background: var(--color-1);
}

.header__inner {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}

.header__logo {
	font-weight: 600;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
}

.header__actions {
	display: flex;
	align-items: center;
	gap: 8px;
}

.header__search {
	position: relative;
	width: 258px;
	height: 28px;
	transition: width 0.3s ease;
}

.header__search-icon {
	position: absolute;
	left: 10px;
	top: 6px;
	display: flex;
}

.header__search-input {
	padding: 7px 12px 7px 36px;
	width: 100%;
	height: 100%;
	background: var(--white);
	border: 1px solid var(--color-2);
	border-radius: 8px;
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
	transition: all 0.3s ease;
}

.header__search-input::placeholder {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--color-3);
}

.header__search-input:hover,
.header__search-input:focus-visible {
	border: 1px solid var(--color-4);
}

.header__search-input:hover + .header__search-icon .icon-search,
.header__search-input:focus-visible + .header__search-icon .icon-search {
	color: var(--black);
}

.header__btn {
	display: flex;
	align-items: center;
	justify-content: center;
	background: var(--color-1);
	border-radius: 4px;
	transition: all 0.3s ease;
}

.header__btn:hover,
.header__btn:focus-visible {
	background: var(--color-2);
}

.header__theme-btn {
	color: var(--dark);
	width: 24px;
	height: 24px;
}

.header__logout-btn {
	gap: 4px;
	width: 66px;
	height: 24px;
	font-weight: 400;
	font-size: 11px;
	line-height: 16px;
	color: var(--black);
}

@media screen and (max-width: 768px) {
	.header__search {
		width: 180px;
	}
}

@media screen and (max-width: 520px) {
	.header__search {
		display: none;
	}
}
</style>
