import * as header     from './cv/header.js';
import * as about      from './cv/about.js';
import * as skills     from './cv/skills.js';
import * as experience from './cv/experience.js';
import * as education  from './cv/education.js';
import * as projects   from './cv/projects.js';
import * as interests  from './cv/interests.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export function renderForWeb (cv, paths)
{
	const keywords = cv.person.keywords.join(',');

	return `<!DOCTYPE html>

	<html>

		<head>

			<title>
				${ cv.person.name } - ${ cv.person.tagline }
			</title>

			<meta charset="utf-8" />

			<meta name="viewport" content="width=device-width, initial-scale=1" />

			<link rel="icon" href="${ paths.asset('favicons/32x32.png') }" sizes="32x32" />
			<link rel="icon" href="${ paths.asset('favicons/128x128.png') }" sizes="128x128" />
			<link rel="icon" href="${ paths.asset('favicons/192x192.png') }" sizes="192x192" />
			<link rel="icon" href="${ paths.asset('favicons/512x512.png') }" sizes="512x512" />

			<link rel="apple-touch-icon" href="${ paths.asset('favicons/180x180.png') }" />

			<meta name="description" content="${ cv.person.summary }" />

			<meta name="keywords" content="${ keywords }" />

			<link href="${ paths.asset('styles/cv.css') }" rel="stylesheet" />

		</head>

		<body class="page">

			<div class="page__content">

				${ header.renderforWeb(cv, paths)     }
				${ about.renderforWeb(cv, paths)      }
				${ skills.renderforWeb(cv, paths)     }
				${ experience.renderforWeb(cv, paths) }
				${ education.renderforWeb(cv, paths)  }
				${ projects.renderforWeb(cv, paths)   }
				${ interests.renderforWeb(cv, paths)  }

			</div>

			<script>
				window.email = '${ cv.contact.email }'
			</script>

			<script type="module" src="${ paths.asset('scripts/cv.js') }"></script>

		</body>

	</html>`;
}

export function renderForLlms (cv)
{
	return [
		header.renderForLlms(cv),
		about.renderForLlms(cv),
		skills.renderForLlms(cv),
		experience.renderForLlms(cv),
		education.renderForLlms(cv),
		projects.renderForLlms(cv),
		interests.renderForLlms(cv)
	]
		.join('\n\n');
}
