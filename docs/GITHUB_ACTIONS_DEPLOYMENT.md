# Hugged Website GitHub Actions deployment

## Environments and credentials

Configure GitHub Environments named `development`, `staging`, and `production`. Add these **environment secrets** to each:

- `GCP_PROJECT_ID`: `hugged-develop`, `hugged-staging`, or `hugged-d5a56`, matching the environment.
- `GCP_SA_KEY`: JSON key for a Hugged-owned Google Cloud deployment service account.

Optional environment variables:

- `GCP_REGION` (default: `asia-southeast1`)
- `CLOUD_RUN_SERVICE` (default: `hugged-web`)
- `ARTIFACT_REGISTRY_REPOSITORY` (default: `cloud-run-source-deploy`)

Do not copy credentials from the ImRabo organization.

## Deployment flow

1. `Website CI` validates the commit on Linux.
2. A successful push to `develop`, `staging`, or `main` triggers deployment.
3. The workflow validates the originating repository, push event, branch, exact tested commit, and environment project ID.
4. GitHub Actions authenticates using `google-github-actions/auth@v3` and `GCP_SA_KEY`.
5. Cloud Build builds the image, pushes it to Artifact Registry, and updates the Cloud Run service.
6. The workflow checks the deployed service URL.

The GitHub deployer submits and observes Cloud Build. The Cloud Build execution service account separately needs permission to push to Artifact Registry, update Cloud Run, and act as the configured runtime service account.

## Security

- Store credentials only as GitHub Environment secrets.
- Protect production with required reviewers.
- Use a dedicated Hugged service account; do not reuse an ImRabo service account.
- Never print or commit service-account JSON.
- Rotate keys and remove unused keys.
