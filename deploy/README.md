# preview.jocc.hu -- deployment, root steps only

Everything that does not need root is already done by the time this is handed over:
the static build exists, the files are staged, permissions are set.

Preconditions (verified before handing this over):
- `preview.jocc.hu` A record points at this machine (188.245.254.200) and has propagated.
- `/var/www/preview.jocc.hu` exists and holds the generated site.

## 1. nginx

```
sudo cp /home/rdd/dev/jocc-hu/deploy/preview.jocc.hu.conf /etc/nginx/sites-available/preview.jocc.hu.conf
sudo ln -s /etc/nginx/sites-available/preview.jocc.hu.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

`nginx -t` must say "test is successful" before the reload. If it does not, stop and
send the error rather than reloading a broken config.

## 2. Certificate

```
sudo certbot --nginx -d preview.jocc.hu
```

The `--nginx` authenticator has worked on this machine four times already
(jocc.hu, backend.jocc.hu, bogarirto.hu, news.jocc.hu). It rewrites the config above
in place and reloads nginx itself; answer yes to the HTTP-to-HTTPS redirect.

## 3. Nothing else

No process to start, no PM2 entry, no port to open. A redeploy is a file copy.

## Removing it later

```
sudo rm /etc/nginx/sites-enabled/preview.jocc.hu.conf
sudo systemctl reload nginx
sudo certbot delete --cert-name preview.jocc.hu
```

Worth doing once the real jocc.hu cutover happens, so the renewal does not outlive the
host it was issued for -- the jocc.hu certificate on this machine is already in that
state (see Suzan's note, 2026-12-07).
