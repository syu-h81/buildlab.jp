import type { WorkFilter } from '../data/siteContent';

const filterButtons = Array.from(document.querySelectorAll<HTMLElement>('[data-filter-button]'));
const workCards = Array.from(document.querySelectorAll<HTMLElement>('[data-work-card]'));

if (filterButtons.length > 0 && workCards.length > 0) {
	const setFilter = (selectedCategory: WorkFilter) => {
		filterButtons.forEach((button) => {
			const category = button.dataset.filterCategory as WorkFilter;
			const isActive = category === selectedCategory;
			button.classList.toggle('is-active', isActive);
			button.setAttribute('aria-pressed', String(isActive));
		});

		workCards.forEach((card) => {
			const workCategory = card.dataset.workCategory;
			const shouldShow = selectedCategory === 'All' || workCategory === selectedCategory;
			card.style.display = shouldShow ? '' : 'none';
		});
	};

	filterButtons.forEach((button) => {
		button.addEventListener('click', () => {
			const selectedCategory = button.dataset.filterCategory as WorkFilter;
			setFilter(selectedCategory);
		});
	});

	const initialCategory: WorkFilter = 'All';
	setFilter(initialCategory);
}
