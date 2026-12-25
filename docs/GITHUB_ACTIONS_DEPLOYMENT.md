# Hugged Website GitHub Actions deployment

## Environments and credentials

Configure GitHub Environments named `development`, `staging`, and `production`. Add these **environment secrets** to each:

- `GCP_PROJECT_ID`: `hugged-develop`, `hugged-staging`, or `hugged-d5a56`, matching the environment.
- `GCP_SA_KEY`: JSON key for a Hugged-only Website deployer service account in that project.

Optional environment variables:

- `GCP_REGION` (default: `asia-southeast1`)
- `CLOUD_RUN_SERVICE` (default: `hugged-web`)
- `ARTIFACT_REGISTRY_REPOSITORY` (default: `cloud-run-source-deploy`)

Do not copy credentials from the ImRabo organization. Prefer a distinct Website deployer identity per environment; do not share this key with Console, Cloud Functions, or Firebase Infrastructure.

## Deployment flow

1. `Website CI` validates the commit on Linux.
2. A successful push to `develop`, `staging`, or `main` triggers deployment.
3. The workflow validates the originating repository, push event, branch, exact tested commit, and environment project ID.
4. GitHub Actions authenticates using `google-github-actions/auth@v3` and `GCP_SA_KEY`.
5. Cloud Build builds the image, pushes it to Artifact Registry, and updates the Cloud Run service.
6. The workflow checks the deployed service URL.

## IAM identity separation

The **GitHub deployer service account** submits Cloud Build and verifies Cloud Run; use narrowly scoped Cloud Build submission, Service Usage Consumer, and read-only Cloud Run permissions. The **Cloud Build execution service account** performs the image build/push and Cloud Run update; grant it Artifact Registry Writer, the required Cloud Build storage/logging permissions, Cloud Run Admin, and Service Account User only on the specific runtime identity it must act as.

Keep the Cloud Run runtime identity separate from both deployment identities and grant it only the application's runtime permissions.

## Security

- Store credentials only as GitHub Environment secrets.
- Protect production with required reviewers.
- Never grant project Owner or Editor for convenience.
- Never print or commit service-account JSON.
- Rotate keys and remove unused keys.
