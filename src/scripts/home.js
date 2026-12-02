import {
	marquee
} from './shared/marquee.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

window.addEventListener('DOMContentLoaded', function ()
{
	if (window.characterizations)
	{
		marquee(document.querySelector('.profile__title'), window.characterizations);
	}
});
