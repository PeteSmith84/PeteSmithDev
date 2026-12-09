# Cloudflare Tunnel ingress, no published ports

Status: deploy half superseded by PeteSmith84/vps ADR 0001 (one platform repo owns the VPS). The tunnel and no-published-ports decision still holds, enforced by that repo.

The Portfolio shares a Hostinger VPS with ADHD-at-home, which has no reverse proxy, a ufw firewall allowing only SSH, and a deploy script that fails if any container on the host publishes a port. So the Portfolio runs as its own compose project (`web` nginx-unprivileged + its own `cloudflared` tunnel routing petesmith.dev to `http://web:8080`) and must never publish a port; publishing one would break the other app's deploys. Deploys copy ADHD-at-home's pattern (GHCR image, a second forced-command SSH key on the `deploy` user, a root-owned `/home/deploy/portfolio/deploy.sh`) rather than sharing code, keeping the two repos independent.

## Considered Options

- nginx on 80/443 behind Cloudflare proxy: rejected, breaks the host-wide port check and needs firewall changes.
- A route on ADHD-at-home's existing tunnel: rejected, that tunnel only reaches its own compose network and would couple the projects.
