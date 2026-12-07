#!/usr/bin/env bash
# One-time setup so GitHub Actions can deploy this repo to Firebase Hosting
# without any stored key (Workload Identity Federation).
# Run once in Cloud Shell, signed in as the project owner:  bash dev/setup-deploy.sh
# Safe to re-run: existing pieces are kept.
set -euo pipefail
PROJECT=almerico
REPO=almerico/almerico-site
SA=github-deploy
POOL=github
PROVIDER=almerico-site
PNUM=$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')
SA_EMAIL="$SA@$PROJECT.iam.gserviceaccount.com"

gcloud services enable iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com --project "$PROJECT"

gcloud iam service-accounts describe "$SA_EMAIL" --project "$PROJECT" >/dev/null 2>&1 || \
  gcloud iam service-accounts create "$SA" --project "$PROJECT" \
    --display-name="GitHub Actions deploy ($REPO)" \
    --description="Deploys Firebase Hosting from GitHub Actions; usable only by $REPO on main"

# Only what a Hosting deploy needs.
for ROLE in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer; do
  gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$SA_EMAIL" --role="$ROLE" --condition=None --quiet >/dev/null
done

gcloud iam workload-identity-pools describe "$POOL" --location=global --project "$PROJECT" >/dev/null 2>&1 || \
  gcloud iam workload-identity-pools create "$POOL" --location=global --project "$PROJECT" --display-name="GitHub Actions"

gcloud iam workload-identity-pools providers describe "$PROVIDER" --location=global --workload-identity-pool="$POOL" --project "$PROJECT" >/dev/null 2>&1 || \
  gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" --location=global --workload-identity-pool="$POOL" --project "$PROJECT" \
    --display-name="$REPO" \
    --issuer-uri="https://token.actions.githubusercontent.com" \
    --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.ref=assertion.ref" \
    --attribute-condition="assertion.repository=='$REPO' && assertion.ref=='refs/heads/main'"

gcloud iam service-accounts add-iam-policy-binding "$SA_EMAIL" --project "$PROJECT" --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/$PNUM/locations/global/workloadIdentityPools/$POOL/attribute.repository/$REPO" --quiet >/dev/null

echo "DONE provider=projects/$PNUM/locations/global/workloadIdentityPools/$POOL/providers/$PROVIDER sa=$SA_EMAIL"
