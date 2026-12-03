# FocusTide marketing site

## Live now

- https://vijaybheda.is-a.dev/focustide-web/

## Custom domains (waiting on DNS PRs)

| Domain | PR |
|---|---|
| https://focustide.is-a.dev/ | https://github.com/is-a-dev/register/pull/64024 |
| https://focustide.is-a.bot/ | https://github.com/free-domains/is-a.bot/pull/968 |

Both CNAME → `vijaybheda.github.io`.

## After a PR merges

1. Confirm DNS: `dig <host> CNAME` → `vijaybheda.github.io.`
2. Add a root `CNAME` file with the **primary** host (`focustide.is-a.dev`)
3. Pages → Custom domain → that host → enforce HTTPS when ready

GitHub Pages supports one custom domain per site. Use `focustide.is-a.dev` as primary; if `.bot` also merges, we can add a small redirect for the second host.

PhonePe: https://indusapp.store/ciult3zh
