# WXT Remote Code Reproduction

Demonstrates that `url:` remote code imports (https://wxt.dev/guide/essentials/remote-code.html) are not resolved when building with Vite 8 (installed by default with WXT 0.20.20).

## Steps to reproduce

```bash
pnpm install
pnpm build
```

## Expected behavior

The `url:https://www.googletagmanager.com/gtag/js?id=G-XXXXXX` import in `utils/google-analytics.ts` should be downloaded at build time and bundled inline into the output JS.

## Actual behavior

The output JS contains a raw `import"url:https://..."` that was never resolved:

```
$ cat .output/chrome-mv3/chunks/popup-*.js | head -c 200
import"url:https://www.googletagmanager.com/gtag/js?id=G-XXXXXX";...
```

The remote code plugin does not intercept and download the URL during the Vite 8 build.

## Environment

- WXT 0.20.20
- Vite 8.0.3
- pnpm 10.x
- Node 22.x
