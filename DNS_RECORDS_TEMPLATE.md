# DNS Records Configuration Template

Copy & customize for your domain registrar.

---

## Primary Domain: selinova-tech.at

### Using Vercel Nameservers (RECOMMENDED)

**At Your Registrar Dashboard:**

Replace existing nameservers with:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
ns3.vercel-dns.com
ns4.vercel-dns.com
```

**Wait:** 24-48 hours for propagation

**Verify:**
```bash
nslookup selinova-tech.at
# Should resolve to Vercel IP: 76.76.19.21
```

---

## Manual DNS Records (If Nameservers Not Allowed)

| Type  | Name  | Value                  | TTL   | Purpose              |
|-------|-------|------------------------|-------|----------------------|
| A     | @     | 76.76.19.21            | 3600  | Root domain → Vercel |
| CNAME | www   | cname.vercel-dns.com   | 3600  | www subdomain        |

**Optional:** Add both A records for redundancy:

| Type  | Name  | Value      | TTL   |
|-------|-------|------------|-------|
| A     | @     | 76.76.19.22| 3600  |

---

## Email Configuration (Optional)

If you need email forwarding with this domain:

| Type  | Priority | Name  | Value                                      | TTL   |
|-------|----------|-------|---------------------------------------------|-------|
| MX    | 10       | @     | aspmx.l.google.com                        | 3600  |
| MX    | 20       | @     | alt1.aspmx.l.google.com                   | 3600  |
| MX    | 30       | @     | alt2.aspmx.l.google.com                   | 3600  |
| MX    | 40       | @     | alt3.aspmx.l.google.com                   | 3600  |
| MX    | 50       | @     | alt4.aspmx.l.google.com                   | 3600  |
| TXT   | -        | @     | v=spf1 include:_spf.google.com ~all       | 3600  |

---

## Per-Asset Custom Domains

### Example: immobilien-portal.co.at

| Type  | Name               | Value                  | TTL   |
|-------|-------------------|------------------------|-------|
| CNAME | immobilien-portal | cname.vercel-dns.com   | 3600  |

### Example: fitness-app.at

| Type  | Name    | Value                  | TTL   |
|-------|---------|------------------------|-------|
| CNAME | fitness | cname.vercel-dns.com   | 3600  |

### Example: doenero.co.at

| Type  | Name    | Value                  | TTL   |
|-------|---------|------------------------|-------|
| CNAME | doenero | cname.vercel-dns.com   | 3600  |

**Add for each asset domain in Vercel Dashboard:**
1. Project → Settings → Domains
2. Click "+ Add"
3. Enter full domain (e.g., `immobilien-portal.co.at`)
4. Configure DNS as above

---

## Step-by-Step for Popular Registrars

### GoDaddy

1. Log in to GoDaddy.com
2. Go to **My Products** → Your Domain
3. Click **Manage DNS** (or Manage Nameservers)
4. Under **Nameservers**, click **Change**
5. Select **I'll use my own nameservers** (if using Vercel NS)
6. Or select **Advanced** to add individual A/CNAME records
7. Add records from table above
8. Save & Wait 24-48 hours

### NameCheap

1. Log in to NameCheap
2. Go to **Domain List**
3. Click **Manage** next to your domain
4. Go to **Nameservers** tab
5. Select **Vercel Nameservers** OR **Advanced DNS**
6. If Advanced DNS: Add records from table
7. Save (takes 30 min - 24 hours)

### 1&1 (Ionos)

1. Log in to Ionos
2. Go to **Domains** → Your Domain
3. Click **Edit DNS Settings** or **Manage Nameservers**
4. For Vercel NS: Replace default nameservers
5. For Manual: Go to **DNS Records** section, add A/CNAME
6. Save

### Domain.com

1. Log in to Domain.com
2. Go to **Manage Domains**
3. Click your domain
4. Go to **Manage Nameservers** or **Advanced DNS**
5. Update nameservers or add DNS records
6. Save

### Austrian Registrars (.at domains)

**Nic.at registrars** (e.g., Domainfactory, netcup, Schlundtech):

1. Log in to registrar dashboard
2. Go to **DNS-Einstellungen** or **Nameserver verwalten**
3. Add Vercel nameservers OR manual records
4. Save & propagate

---

## Verification Commands

### Linux/Mac/WSL

```bash
# Check if domain resolves to Vercel
nslookup selinova-tech.at

# Check specific DNS record
dig selinova-tech.at A
dig www.selinova-tech.at CNAME

# Check nameserver
nslookup -query=NS selinova-tech.at
```

### Windows (Command Prompt)

```cmd
nslookup selinova-tech.at
nslookup -type=CNAME www.selinova-tech.at
```

### Online Tools

- **whatsmydns.net** – See DNS propagation globally
- **dnschecker.org** – Check all DNS records
- **sslchecker.com** – Verify SSL certificate active
- **pingmydomain.com** – Response time test

---

## Common Issues & Fixes

### "Domain Not Found" After 48 Hours

- [ ] Check at whatsmydns.net (not fully propagated?)
- [ ] Verify nameserver values in registrar (typo?)
- [ ] Clear DNS cache: `ipconfig /flushdns` (Windows) or `sudo dscacheutil -flushcache` (Mac)
- [ ] Try different DNS servers: 8.8.8.8 (Google) or 1.1.1.1 (Cloudflare)

### CNAME Records Not Working

- [ ] Ensure no trailing dot (e.g., `cname.vercel-dns.com.` ← bad)
- [ ] Check @ symbol vs subdomain name matches
- [ ] Wait 24 hours – CNAME propagation can be slower
- [ ] Verify in Vercel that domain is actually added

### SSL Certificate Not Activating

- [ ] DNS must resolve first (check whatsmydns.net)
- [ ] Wait 15-30 min after DNS propagation
- [ ] In Vercel, click "Refresh Certificate Status"
- [ ] Or manually issue certificate in Vercel dashboard

### Multiple Subdomains Not Working

Example: You want `assets.selinova-tech.at` AND `demos.selinova-tech.at`

**Solution:**

| Type  | Name   | Value                  | TTL   |
|-------|--------|------------------------|-------|
| CNAME | assets | cname.vercel-dns.com   | 3600  |
| CNAME | demos  | cname.vercel-dns.com   | 3600  |

Then in Vercel Dashboard → Domains, add both:
- `assets.selinova-tech.at`
- `demos.selinova-tech.at`

---

## Rollback / Change Registrar

If you need to switch registrars while keeping your domain:

1. **Unlock** domain at old registrar
2. Get **Authorization Code** (also called "Domain Transfer Code")
3. At new registrar, use **Transfer Domain** option
4. Enter domain + authorization code
5. Complete transfer (1-5 days)
6. Update DNS at new registrar

---

## Timeline

| Time    | Event                              |
|---------|-------------------------------------|
| Minute 0 | DNS records added at registrar     |
| Hour 1-6 | Partial propagation begins        |
| Hour 6-24| ~95% of world sees new records    |
| Hour 24-48| Full propagation (100% global)   |

**You can usually start seeing results after 2-6 hours**, but wait 24 hours before troubleshooting.

---

**Reference:** [Vercel DNS Docs](https://vercel.com/docs/concepts/projects/domains/add-a-domain)
