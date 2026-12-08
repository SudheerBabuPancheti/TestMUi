# Playwright 102 - HyperExecute

## Local run
```
npm install
npx playwright install
npm test
```

## HyperExecute
1. `npm install` once locally and commit `package-lock.json` (the cache key depends on it).
2. In the HyperExecute dashboard, add a secret named `APP_SECRET` (any value).
3. Download the CLI, then:
```
./hyperexecute --user <LT_USERNAME> --key <LT_ACCESS_KEY> --config hyperexecute.yaml
```
4. After the job: Dashboard > job > Artifacts > download the merged archive (report, videos, traces, screenshots).

## GitHub Actions
Add repo secrets `LT_USERNAME` and `LT_ACCESS_KEY`; the workflow in `.github/workflows/hyperexecute.yml` triggers the job on push / PR / manual dispatch.

## Feature map (hyperexecute.yaml)
| Requirement | YAML key |
|---|---|
| Parallel on Windows + Linux | `runson`, `matrix.os`, `testSuites`, `concurrency` |
| Artifacts management | `mergeArtifacts`, `uploadArtefacts` |
| Secrets management | `${{ .secrets.APP_SECRET }}` |
| Env variables | `env:` |
| Pre steps + dependency caching | `pre`, `cacheKey`, `cacheDirectories` |
| Post steps | `post` |
| GitHub Actions | `.github/workflows/hyperexecute.yml` |
