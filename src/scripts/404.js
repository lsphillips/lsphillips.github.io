import {
	marquee
} from './shared/marquee.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

window.addEventListener('DOMContentLoaded', function ()
{
	if (window.excuses)
	{
		marquee(document.querySelector('.not-found__byline'), window.excuses);
	}
});
