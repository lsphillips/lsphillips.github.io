# The Personal Website for Luke S. Phillips

[![Built & deployed using GitHub Action](https://github.com/lsphillips/lsphillips.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/lsphillips/lsphillips.github.io/actions)

The source code for the personal website of Luke S. Phillips.

## Website Data

Page content is stored in YAML files in the [data](data) directory. The [build script](build.js) explicitly chooses which data file to pass to each [template](src/templates) and where to write the resulting HTML.

If a page requires an image, then the image file should be put in the [data/images](data/images) directory. The image paths in the data files should be relative to that directory, for example if the image is at `data/images/avatar.png` then the path should be just `avatar.png`.

## Development

> [!NOTE]
> You will need [Bun](https://bun.sh/) installed (CI uses v1.4.2).

Install dependencies with:

``` bash
bun install --frozen-lockfile
```

### Building

To build a deployable bundle in the `website` directory, run this command:

``` bash
bun run build
```

### Running locally

To run the website on a local development server running on port `1992`, run this command:

``` bash
bun run develop
```

> [!TIP]
> Changes under [src](src) or [data](data) will trigger a rebuild automatically.

### Code Quality

To perform code quality checks, powered by Oxlint, run this command:

``` bash
bun run lint
```

To apply available automatic fixes, run `bun run lint:fix`.

## Deployment

The website is hosted through GitHub Pages. The [Build](.github/workflows/build.yml) workflow installs dependencies, lints, builds and packages the website. The [Deploy](.github/workflows/deploy.yml) workflow calls it and deploys the resulting artifact to GitHub Pages.

### DNS

The `lsphillips.com` apex domain has `A` records pointing to the following GitHub IP addresses:

  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`

It also has a `CNAME` record pointing the `www` subdomain to `lsphillips.github.io`.

### Routes

Some routes are seperate deployments; managed in different repositories. Those routes are:

| Routes            | Repository                       |
| ----------------- | -------------------------------- |
| `/cv`             | https://github.com/lsphillips/cv |
