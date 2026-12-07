# Deployment

The site is a static export: `pnpm build` writes it to `out/` as plain files. It's served from a
private S3 bucket through CloudFront, at `jeffreypaulsullivan.com` and `www.jeffreypaulsullivan.com`,
live since 7 December 2026.

## How a change reaches the site

1. A pull request merges into `main`.
2. CI runs on `main` (`.github/workflows/ci.yml`).
3. If CI passes, the Deploy workflow (`.github/workflows/deploy.yml`) runs in the `production`
   environment:
   - It builds `out/` from that commit and checks it (`node scripts/check-export.mjs`).
   - It signs in to AWS as the deploy role. GitHub's OpenID Connect token proves which repository,
     environment and commit is asking, so no AWS keys are stored in GitHub.
   - It copies `out/` to the bucket: new files first, then the pages, and old files are deleted last.
     Files in `_next/static/` are named after their contents, so browsers may keep them for a
     year. Every other file is checked again on each visit.
   - It clears CloudFront's cache and waits until that's done.
   - It checks that CloudFront serves the page with the footer showing `version.txt`'s version.

Every merge deploys, including one that only changes docs; the site it builds is then the same.
Releases are separate ([CONTRIBUTING.md, Releases](../CONTRIBUTING.md#releases)).

**Deploy again, or go back to an earlier version:** Actions → Deploy → Run workflow. Leave the
commit empty for `main`'s newest, or give a 40-character commit of `main`. Only commits on `main`
are deployed.

## One-time setup

This is done; it's kept here to check the settings against, or to set it up again. Do the steps
in order. Steps 1 to 5 don't touch the live domain.

### 1. The bucket

S3 → Create bucket. Any free name (for example `jeffreypaulsullivan-site`), in any region; note
the region. Keep **Block all public access** on, and leave static website hosting off: only
CloudFront reads the bucket. The other settings keep their defaults:

- **Bucket Versioning: Disable.** Git holds every version of the site, and going back is a deploy
  of an earlier commit; versioning would only keep files each deploy replaces.
- **Default encryption: SSE-S3** (Amazon S3 managed keys), which CloudFront reads with no extra
  setup. SSE-KMS would also need the distribution let into the KMS key. (Bucket Key only applies
  to SSE-KMS.)
- **Tags:** none needed.

### 2. The certificate

Certificate Manager, **in US East (N. Virginia), `us-east-1`** (CloudFront only uses certificates
from there) → Request a public certificate for `jeffreypaulsullivan.com` and
`www.jeffreypaulsullivan.com`, with DNS validation. "Create records in Route 53" adds the
validation records; the certificate is issued once they're found.

### 3. The CloudFront distribution

CloudFront → Create distribution:

- **Origin:** the bucket's S3 address (`BUCKET.s3.REGION.amazonaws.com`, not a website
  endpoint), with no origin path.
- **Private access:** tick **Allow private S3 bucket access to CloudFront**. CloudFront then
  creates an origin access control and adds the bucket policy that lets it read the bucket.
  (On a console that doesn't offer that box, choose **Origin access control**, create a new
  control, and copy the bucket policy it offers into the bucket's Permissions → Bucket policy.)
- **Origin and cache settings:** the recommended ones.
- **Alternate domain names and certificate:** leave empty for now (step 7).

After it's created, check or set these on the distribution:

- **Behaviors** → the default behavior → Edit: **Viewer protocol policy** Redirect HTTP to HTTPS,
  **Cache policy** CachingOptimized, **Response headers policy** SecurityHeadersPolicy.
- **General** → Settings → Edit: **Default root object** `index.html`.
- **Error pages:** a custom error response for **403** and one for **404**. Each responds with
  `/404.html` and HTTP code **404**. S3 answers 403, not 404, for a file that isn't there, because
  CloudFront isn't allowed to list the bucket.

Note the distribution's ID and its address (`d….cloudfront.net`).

### 4. The deploy role

IAM → Identity providers → Add provider: OpenID Connect, provider URL
`https://token.actions.githubusercontent.com`, audience `sts.amazonaws.com`. (Skip this if the
account already has it.)

IAM → Roles → Create role → Custom trust policy. Replace `ACCOUNT_ID` with the account's ID. This
lets only this repository's `production` environment take the role:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:jps531/jps-portfolio:environment:production"
        }
      }
    }
  ]
}
```

Give it this permissions policy (inline), with the bucket's name, the account ID and the
distribution's ID filled in. It can change this bucket and clear this distribution's cache, and
nothing else:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListTheBucket",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::BUCKET"
    },
    {
      "Sid": "WriteTheSite",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::BUCKET/*"
    },
    {
      "Sid": "ClearTheCache",
      "Effect": "Allow",
      "Action": [
        "cloudfront:CreateInvalidation",
        "cloudfront:GetInvalidation",
        "cloudfront:GetDistribution"
      ],
      "Resource": "arn:aws:cloudfront::ACCOUNT_ID:distribution/DISTRIBUTION_ID"
    }
  ]
}
```

Note the role's ARN.

### 5. The GitHub environment

The repository's Settings → Environments → New environment, named `production`:

- **Deployment branches and tags:** Selected branches and tags → `main`.
- **Environment variables** (variables, not secrets: none of them is a secret):

  | Name                         | Value                                    |
  | ---------------------------- | ---------------------------------------- |
  | `AWS_ROLE_ARN`               | The role's ARN, from step 4              |
  | `AWS_REGION`                 | The bucket's region, such as `us-east-1` |
  | `S3_BUCKET`                  | The bucket's name                        |
  | `CLOUDFRONT_DISTRIBUTION_ID` | The distribution's ID (not its address)  |

Until all four are set, the Deploy workflow fails at its first step and names the ones missing.

### 6. The first deploy

Actions → Deploy → Run workflow. When it's green, open the distribution's `d….cloudfront.net`
address and check the site, in light and dark mode and on a phone, before moving the domain to it.
An address that doesn't exist should show the 404 page.

### 7. Move the domain from Amplify

CloudFront doesn't let two distributions claim the same domain name, and Amplify serves its site
through a distribution of its own. So the domain leaves Amplify first, and the site is down for the
few minutes between the two steps below.

1. Amplify → the old app → Hosting → Custom domains: remove `jeffreypaulsullivan.com`.
2. CloudFront → the distribution → Edit: add `jeffreypaulsullivan.com` and
   `www.jeffreypaulsullivan.com` as alternate domain names, and choose the certificate from step 2.
3. Route 53 → the `jeffreypaulsullivan.com` hosted zone. For each of the two names, make an **A**
   record and an **AAAA** record that are an **Alias** to the distribution. If a record Amplify made
   for either name is still there (an A alias or a CNAME), delete it first.
4. Open `https://jeffreypaulsullivan.com` and `https://www.jeffreypaulsullivan.com`, and check that
   the footer shows the version just deployed. A network that looked up a name while it had no
   record may keep answering "not found" for a while: up to the last number in the zone's SOA
   record, in seconds (Route 53 sets 86400, a day). `nslookup NAME ns-….awsdns-….com`, with one
   of the zone's name servers, shows what Route 53 itself answers; a phone on mobile data shows
   what the rest of the internet sees.
5. Once the new site has been up for a while, delete the old Amplify app.
