import * as head       from './common/head.js';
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
	return `<!DOCTYPE html>

	<html>

		${ head.renderForWeb({
			title       : `${cv.person.name} - ${cv.person.tagline}`,
			stylesheet  : 'styles/cv.css',
			keywords    : cv.person.keywords,
			description : cv.person.summary
		}, paths) }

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
