import {
	setupLazyImages
} from './shared/lazy-images.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function setupEmailRevealer (obfuscated)
{
	function createLinkElement (text, className, href = '')
	{
		const link = document.createElement('a');

		link.innerText = text;
		link.href      = href;
		link.className = className;

		return link;
	}

	const revealer = createLinkElement('Reveal email address', 'contact__link');

	revealer.addEventListener('click', event =>
	{
		event.preventDefault();

		// Deobfuscate.
		const email = atob(
			obfuscated.split('').reverse().join('')
		).replaceAll('[dot]', '.').replaceAll('[at]', '@').split('@').reverse().join('@');

		revealer.parentNode.replaceChild(
			createLinkElement(email, 'contact__link', `mailto:${email}`), revealer
		);
	});

	document.querySelector('.contact__email').replaceWith(revealer);
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

window.addEventListener('DOMContentLoaded', function ()
{
	// Lazy images.
	setupLazyImages();

	// Email revealer.
	if (window.email)
	{
		setupEmailRevealer(email);
	}
});
