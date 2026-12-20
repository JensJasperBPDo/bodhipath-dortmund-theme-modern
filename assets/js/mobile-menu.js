/* Handymenü schließt, wenn man außerhalb des Menüs tippt. */
document.addEventListener('click', function (e) {
	var menu = document.querySelector('.wp-block-navigation__responsive-container.is-menu-open');
	if (!menu || menu.contains(e.target)) { return; }
	if (e.target.closest && e.target.closest('.wp-block-navigation__responsive-container-open')) { return; }
	var close = menu.querySelector('.wp-block-navigation__responsive-container-close');
	if (close) { close.click(); }
});
