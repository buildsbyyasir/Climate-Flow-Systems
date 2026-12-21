# Deployment plan: GitHub → Vercel → Hostinger DNS

Status legend: [x] done · [ ] pending · (A) needs the owner's approval or sign-in

1. [x] GitHub repo `buildsbyyasir/Climate-Flow-Systems` connected; `main` = production, `develop` = preview work.
2. [x] Vercel project `climateflowsystems` linked to the repo (Node 22.x). Original note: connect GitHub under Account Settings → Authentication (API currently refuses to link: no GitHub login connection), then import the repo (framework auto-detected: Next.js, Node 20+). Add environment variables from README.
3. [x] (2026-12-20) Verify the preview deployment: build log clean, all routes 200, calculators work, sitemap and robots correct.
4. [ ] Add `climateflowsystems.com` and `www.climateflowsystems.com` to the Vercel project (www redirects to apex in `next.config.ts`).
5. [ ] (A) Hostinger DNS — **only after step 3 passes**:
   - Export a snapshot of the current zone first (Hostinger DNS snapshots) and keep it as the rollback point.
   - Keep every MX, TXT (SPF/DKIM/DMARC, verification) and other records untouched.
   - Change only: apex `A @` → the IP Vercel shows for the domain (Vercel currently documents `76.76.21.21`; use the value in the dashboard), and `CNAME www` → `cname.vercel-dns.com` (or the project-specific value Vercel shows).
   - Lower TTL to 300 s a day before if possible.
6. [ ] Wait for Vercel to verify the domain and issue TLS; confirm `https://climateflowsystems.com` and `https://www` both load with a valid certificate.
7. [ ] Submit `https://climateflowsystems.com/sitemap.xml` in Google Search Console; verify ownership with a DNS TXT record.

## Rollback
Restore the saved Hostinger DNS snapshot (or re-set the previous A/CNAME values). Email records are never changed, so mail is unaffected either way.
