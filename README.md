# My Wellness Library

## Design
### Ailments & Home Remedies — Design

Visitors can browse ailments and read home remedy information on a public website. The public catalog stays available while the AWS server is stopped. For interviews, I start the server and use the same React interface locally to demonstrate real API requests and database changes on AWS.

### 1. How the two modes work

| | Public mode | Live demo mode |
| --- | --- | --- |
| Where the interface runs | Vercel | Vite on my laptop, using the same React components |
| Where the data comes from | `/ailments.json` served by Vercel | Express API running on AWS EC2, backed by MongoDB |
| What users can do | Browse the published catalog | Browse live records and sign in as an admin to create, update, or delete them |
| When EC2 is stopped | The catalog still works | The live API is unavailable |

```mermaid
flowchart TB
    Visitor["Public visitor"] --> Vercel["Vercel: React site, JSON, and images"]
    GitHub["GitHub: source and published catalog"] -->|Deploy from main| Vercel
    Laptop["Interview: local React UI or curl"] -->|SSH tunnel| API["Express API on EC2"]
    API --> Mongo["MongoDB on EC2"]
    GitHub -->|Seed demo database| Mongo
```

In **public mode**, React fetches `/ailments.json` from the same Vercel deployment that served the page. A *snapshot* is a copy of the catalog at the time it was published. Vite copies files in `client/public/` into the site build, so `client/public/ailments.json` becomes `/ailments.json`. GitHub stores and versions the file. Vercel serves it to visitors. [Vite static assets](https://vite.dev/guide/assets)

In **live demo mode**, the local React app sends `/api` requests to a Vite development proxy. The proxy sends them through an SSH tunnel to Express on EC2. Express queries or updates MongoDB using Mongoose. For example, after I rename an entry through the live UI, a fresh API request returns the new name. The public site continues showing the last published version.

### 2. Repository and deployment

| Path | Purpose |
| --- | --- |
| `client/` | React and Vite frontend with its own `package.json`. Vercel uses this as the project root. |
| `client/public/ailments.json` | Published catalog. It contains only fields intended for public display. |
| `client/public/images/` | Compressed WebP images referenced by the catalog. Each filename is served under `/images/`. |
| `server/` | Node.js, Express, and Mongoose, with its own `package.json` and `Dockerfile`. |
| `docker-compose.yml` | Runs the API and MongoDB as two services locally and on EC2. |
| `scripts/` | Seed and export scripts for moving catalog data between MongoDB and the public JSON format. |

The API connects to MongoDB using its Compose service name, such as `mongodb:27017`. A named Docker volume mounted at `/data/db` keeps MongoDB data across container restarts and replacements. On EC2, that volume lives on the EBS disk, so it also survives a stop/start. The database volume, credentials, and `.env` files stay outside Git. [Docker volumes](https://docs.docker.com/engine/storage/volumes/) · [EC2 stop and start](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html)

### 3. Catalog data and API

MongoDB stores one document per ailment with an embedded array of remedies. Each remedy can include ingredients, steps, precautions, and source links. Use a stable ID such as `demo-ailment` across the database, JSON export, and API. The export and API list use the same display fields so the React components can render either source.

Example item returned by the API and included in the public JSON array. The values are placeholders that illustrate the format.

```json
{
  "id": "demo-ailment",
  "name": "Example ailment",
  "image": "/images/demo-ailment.webp",
  "remedies": [
    {
      "name": "Example remedy",
      "ingredients": ["Example ingredient"],
      "steps": ["Example step"],
      "precautions": "Example precaution",
      "sources": ["https://example.com/reference"]
    }
  ],
  "whenToSeekCare": "Reviewed guidance goes here.",
  "lastReviewed": "2026-12-01"
}
```

| Request | Purpose | Access |
| --- | --- | --- |
| `GET /api/ailments` | List live ailments | Available to clients that can reach the API |
| `POST /api/ailments` | Create an ailment | Authenticated admin |
| `PUT /api/ailments/:id` | Replace an ailment record | Authenticated admin |
| `DELETE /api/ailments/:id` | Delete an ailment | Authenticated admin |

Express validates submitted data and authorizes every write. MongoDB stays on the internal Docker network with no host port published. On EC2, publish the API port on the host loopback interface only, for example `127.0.0.1:3000:3000`. Express listens on `0.0.0.0:3000` inside its container so the Docker port mapping can reach it. [Docker port publishing](https://docs.docker.com/engine/network/port-publishing/)

### 4. Publishing catalog updates

1. Start the local API and database with `docker compose up -d`. Seed the local database from the latest committed snapshot when starting fresh.
2. Edit the catalog through the local API. Review remedy sources, precautions, and guidance on when to seek care before publishing.
3. Export the public fields to `client/public/ailments.json` in a stable order. Commit the JSON and any new images in one pull request so the data and its assets are reviewed together.
4. After the pull request merges into the configured production branch, Vercel deploys the updated snapshot. The public site serves the new catalog once that deployment is live. [Vercel Git deployments](https://vercel.com/docs/git)

For interviews, seed a separate demo database from the committed snapshot when you want a clean starting point. Changes made during the demo stay in that database. A public content change goes through the pull request workflow.

### 5. Running the AWS interview demo

The EC2 instance uses an **auto-assigned public IPv4 address** so my laptop can reach it over SSH. That address usually changes when the instance is stopped and started again. A **hostname** is a name that resolves to an IP address. An **Elastic IP** is a reserved public IPv4 address that can stay the same across restarts. The demo uses the current IP directly, so a custom hostname and Elastic IP are optional. [EC2 stop and start](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html) · [Elastic IP basics](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html)

1. Start EC2 and copy its current public IPv4 address. Restrict the EC2 security group's inbound SSH rule to your current public IP.
2. Confirm the Compose services are running on EC2 with `docker compose ps` from the repository directory. If needed, run `docker compose up -d`.
3. Run the tunnel command on your laptop. Replace `PUBLIC_IPV4` with the current address and use the SSH username for your EC2 image. This example assumes Amazon Linux and an API on port `3000`.

   ```bash
   ssh -N -L 127.0.0.1:8080:127.0.0.1:3000 ec2-user@PUBLIC_IPV4
   ```

4. Keep the tunnel open and run this in a second terminal on your laptop. Port `8080` is local, but the request is forwarded to Express on EC2. [OpenSSH local port forwarding](https://man.openbsd.org/ssh#L)

   ```bash
   curl --fail http://127.0.0.1:8080/api/ailments
   ```

5. To demo the UI, start Vite in live mode with a development proxy from `/api` to `http://127.0.0.1:8080`. Show the live list, sign in, edit a record, and refresh to show that MongoDB kept the change. Close the tunnel and stop EC2 afterward.

This workflow is intended for a screen-shared demo. If an interviewer needs to open the Vercel site on their own device and try the live API, the browser needs a publicly reachable HTTPS endpoint for this design. That would require TLS and a CORS rule for the Vercel origin. An HTTPS page blocks browser requests to a plain HTTP API on a public IP. [MDN mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)

### 6. Why these choices

- **Keep the public JSON in GitHub.** A catalog of roughly 100 ailments is small enough to ship as a single file. Git records what changed, reviewers can see content edits in a pull request, and a previous snapshot can be restored by reverting the change. Vercel serves the JSON and images alongside the frontend.
- **Use AWS only for live demos.** Public requests go straight to Vercel without waiting for EC2. During interviews, I can show EC2, Docker Compose, an Express REST API, authenticated writes, and MongoDB persistence. An explicit live mode makes an AWS connection failure visible during the demo.
- **Accept that public updates follow deployments.** An edit in MongoDB can appear immediately in the live UI. A public edit becomes visible after export, review, and a Vercel deployment. That workflow fits a small catalog that changes occasionally.
- **Keep the API and database in separate containers.** Compose runs them together, and the API can be rebuilt independently. The database keeps its data on a named volume.
- **Avoid paying for an idle public IP.** AWS lists public IPv4 at $0.005 per hour. Five hours with an auto-assigned IP cost about $0.025 for the IP. Keeping an Elastic IP allocated for a 730-hour month costs about $3.65 for the IP alone. Stopping EC2 ends instance compute billing, while attached EBS storage still incurs charges. Using illustrative rates of $0.0112 per compute hour and $0.0912 per GB-month for 20 GB of EBS, five demo hours come to about **$1.91 before tax and credits** for compute, IPv4, and storage. [AWS IPv4 pricing](https://aws.amazon.com/vpc/pricing/) · [EC2 billing when stopped](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_StartInstances.html)

### 7. How to verify the design

- With EC2 stopped, open the Vercel site and confirm that the catalog and images load.
- With EC2 running, use the tunnel to request `/api/ailments` and confirm that the response comes from the live API.
- Try a write without signing in, then repeat as an admin. Confirm that only the admin can save the change.
- Refresh the live UI after saving and check that the edited entry is still there. Open the Vercel site and confirm that it still shows the published snapshot.


## Disclaimer

I maintain this project for my own personal use. The website and repository
are publicly accessible. The content does not constitute professional
medical advice, diagnosis, or treatment.

[Read the full disclaimer](./DISCLAIMER.md).