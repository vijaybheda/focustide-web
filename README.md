# FocusTide marketing site

Static landing page for **FocusTide**.

## Live now

- https://vijaybheda.is-a.dev/focustide-web/

## Custom domain (waiting on DNS PR)

- Target: https://focustide.is-an.app/
- DNS PR: https://github.com/YanDao0313/is-an.app/pull/4
- Record: `CNAME` → `vijaybheda.github.io.`

Do **not** add a `CNAME` file / Pages custom domain until that PR is merged and `focustide.is-an.app` resolves. Adding it early redirects the working preview URL away from a dead hostname.

## After the PR merges

1. Confirm DNS: `dig focustide.is-an.app CNAME` → `vijaybheda.github.io.`
2. Add root `CNAME` file with contents: `focustide.is-an.app`
3. Pages → Custom domain → `focustide.is-an.app` → enforce HTTPS when the cert is ready

PhonePe: https://indusapp.store/ciult3zh
