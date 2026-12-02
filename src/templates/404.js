import * as head from './common/head.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export function renderForWeb ({
	title,
	byline,
	excuses,
	explanation
}, paths)
{
	return `<!DOCTYPE html>

	<html>

		${ head.renderForWeb({
			title, stylesheet : 'styles/404.css'
		}, paths) }

		<body class="page">

			<div class="page__content">

				<div class="not-found">
					<header class="not-found__header">
						<h1 class="not-found__title">
							${ title }
						</h1>
						<h2 class="marquee not-found__byline">
							${ byline }
						</h2>
					</header>
					<p class="not-found__explanation">
						${ explanation }
					</p>
				</div>

			</div>

			<script>
				window.excuses = ${ JSON.stringify(excuses) }
			</script>

			<script type="module" src="${ paths.asset('scripts/404.js') }"></script>

		</body>

	</html>`;
}
