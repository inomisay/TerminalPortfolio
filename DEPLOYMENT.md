# Deployment

There are two versions of this site, and both run the same code (`src/ui.js` and `config/settings.js`).

| Version | How people open it | Where it runs | Cost |
|---|---|---|---|
| Browser | a normal link | Vercel | free |
| SSH | `ssh -p 31337 <host>` | a server that accepts raw TCP (Fly.io or an Azure VM) | free on Fly's Free plan or with Azure for Students credit |

When you change `config/settings.js`, push to `main`. Vercel rebuilds the browser version by itself. The SSH version only changes after you redeploy it (see below).

---

## Browser version (Vercel)

`web/` holds a small wrapper that runs the blessed UI inside [xterm.js](https://xtermjs.org/) in the page. `npm run build:web` bundles it into `web/dist`, and `vercel.json` tells Vercel to do exactly that.

Try it locally:

```bash
npm install
npm run preview:web
```

What is different from SSH:

- `convert` doesn't work, because it reads and writes image files on disk. It prints a short message pointing to the SSH version instead.
- Ctrl+C restarts the session instead of closing it.
- Clicking a section name in the tab bar opens it, since phones have no Tab key.
- The colours are the real hex values from `ui.js`. Over SSH, blessed rounds them to the nearest of the 256 terminal colours, which makes the purples look grey in most terminals.

---

## SSH version

Vercel only serves web pages, so for real SSH you need a host that lets you open a TCP port. Two options cost nothing or close to it.

### Option A: Fly.io Free plan

Fly added a Free plan in November 2026: $5 of usage every month, up to 3 machines. It needs a credit card. If you go over $5, Fly moves you to Pay As You Go and keeps your app running, so the card gets charged. It doesn't stop.

What this app uses: one `shared-cpu-1x` machine with 256 MB (about $2 a month in Amsterdam) and one dedicated IPv4 address ($2 a month). That's about $4, which stays under the $5.

The dedicated IPv4 is needed because Fly's shared IP only handles web traffic. A raw TCP port like 31337 needs its own address. Without one, the app only works over IPv6, and many home internet connections can't reach that.

Steps:

1. Install flyctl: https://fly.io/docs/flyctl/install/
2. Log in, then switch your organisation to the **Free** plan in the Fly dashboard under Billing. Add a billing alert at $4 while you're there.
3. From this folder:

   ```bash
   flyctl auth login
   flyctl apps create inomisay        # only the first time
   flyctl ips allocate-v4             # dedicated IPv4, $2/month
   flyctl deploy
   ```

4. Test it:

   ```bash
   ssh -p 31337 inomisay.fly.dev
   ```

To update it later, push your changes and run `flyctl deploy` again.

Keep `fly.toml` as it is: one machine, `min_machines_running = 1`, no volume. A second machine or a volume is what would push you past $5.

### Option B: Azure for Students

Azure for Students gives $100 of credit for 12 months, renewable every year while you're a student, and it doesn't ask for a credit card. You sign up with your Dokuz Eylül student email. The free services include 750 hours a month of a small `B1s` Linux VM, which is enough to run one machine all month.

This takes more setup than Fly, because you run the server yourself.

1. Sign up at https://azure.microsoft.com/free/students
2. In the Azure portal create a **Virtual machine**:
   - Image: Ubuntu Server 24.04 LTS
   - Size: `B1s` (shows as free-eligible)
   - Authentication: SSH public key (download the key file Azure creates)
   - Inbound ports: allow SSH (22) for now
3. After it's created, open the VM → **Networking** → add an inbound rule: TCP, port `31337`, source Any, action Allow.
4. Optional but nice: VM → **Overview** → click the public IP → **Configuration** → set a DNS name label such as `inomisay`. You get an address like `inomisay.westeurope.cloudapp.azure.com` instead of a bare IP.
5. Connect to the VM as the admin (port 22, your key) and set it up:

   ```bash
   ssh -i yourkey.pem azureuser@<public-ip>

   # on the VM
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs git
   git clone https://github.com/inomisay/TerminalPortfolio.git
   cd TerminalPortfolio
   npm ci --omit=dev
   sudo npm install -g pm2
   PORT=31337 pm2 start server.js --name terminal
   pm2 save
   pm2 startup        # run the command it prints, so the site comes back after a reboot
   ```

6. Test it from your own computer:

   ```bash
   ssh -p 31337 <public-ip or DNS name>
   ```

To update it: connect as admin, then `cd TerminalPortfolio && git pull && pm2 restart terminal`.

Two things to watch:

- Port 22 is the real admin login for the VM and port 31337 is the portfolio. Never open your portfolio on 22, and keep the admin key private.
- Set a budget alert in **Cost Management** so you notice if anything starts using the credit. If the $100 runs out, Azure turns the subscription off rather than charging you.

### Host key (both options)

`server.js` creates `keys/host.key` the first time it starts. On Fly a new key is created on every deploy, so people who connected before will see a "REMOTE HOST IDENTIFICATION HAS CHANGED" warning. If that starts to bother you, keep one key and give it to the server every time (on Fly as a secret, on Azure it already stays on the VM's disk). On Azure this isn't a problem.

---

## Which one to pick

- Have a card that works for international online payments: Fly. Your `Dockerfile` and `fly.toml` are already set up, so it's about five commands.
- No card, or you'd rather not risk a charge: Azure for Students.
- Either way, the browser version stays the main link to share. Most people who see your portfolio won't open a terminal.

Prices and plans were checked in December 2026. Look at https://fly.io/pricing and https://azure.microsoft.com/free/students again before you start, because both change.
