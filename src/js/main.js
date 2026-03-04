// Project modal handling

document.addEventListener('DOMContentLoaded', function () {
	const modalOverlay = document.getElementById('projectModal');
	const modalTitle = document.getElementById('modalTitle');
	const modalBody = document.getElementById('modalBody');
	const modalClose = document.getElementById('modalClose');
	const modalEnquire = document.getElementById('modalEnquire');

	function openModal(title, html) {
		modalTitle.textContent = title;
		modalBody.innerHTML = html;
		modalOverlay.style.display = 'flex';
		// focus for accessibility
		modalClose.focus();
	}

	function closeModal() {
		modalOverlay.style.display = 'none';
	}

	// Attach click handlers to project buttons
	document.querySelectorAll('.project-btn').forEach(btn => {
		btn.addEventListener('click', function (e) {
			e.preventDefault();
			const box = btn.closest('.project-box');
			if (!box) return;
			const titleEl = box.querySelector('h3');
			const title = titleEl ? titleEl.textContent : 'Project Details';
			// Build details from the project-box-content
			const contentEl = box.querySelector('.project-box-content');
			// Clone content but remove the button
			const clone = contentEl.cloneNode(true);
			const btns = clone.querySelectorAll('.project-btn');
			btns.forEach(b => b.remove());
			// Optional: improve markup for modal
			const html = clone.innerHTML;
			openModal(title, html);
			// set enquire link to contact
			modalEnquire.setAttribute('href', '#contact');
			// smooth scroll when enquire clicked
			modalEnquire.addEventListener('click', closeModal, { once: true });
		});
	});

	// Close handlers
	modalClose.addEventListener('click', closeModal);
	modalOverlay.addEventListener('click', function (e) {
		if (e.target === modalOverlay) closeModal();
	});
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape') closeModal();
	});
});
