# Development signing key

`prism-dev.pem` is an RSA-2048 private key generated once with Node's `crypto` **only to give
the unpacked/dev Chromium extension a stable ID**. Its public half (`public-key.txt`, base64
SPKI DER) is embedded as `"key"` in the Chromium manifest by `build.mjs`.

Resulting extension ID: **`kbkiecanagonbbiheiblgmdigonifcmf`**
(= first 32 hex chars of SHA-256(public key DER), mapped `0-9a-f` → `a-p`).

The native host allows this origin, and the published store listing's ID
(`mmcdeiglkbfbicdjboocmhehodogilfl`, `LEGACY_CHROME_EXTENSION_IDS`), by default
(`prism_native_host::chrome_extension_ids()`).

Keep `prism-dev.pem`: the ID above is only reproducible with it. The earlier key was lost, which
is why the Chrome Web Store listing keeps the old `mmcdeig…` ID — it can never be updated with a
new key, so that ID stays allowed. Packing a `.crx` with a different key always yields a different
ID, and the browser then refuses to start the host ("Access to the specified native messaging host
is forbidden"); pass such an ID to `prism-native-host register --extension-id-chrome <id>`.
It is not a secret — the key is only used to make the ID stable, not to sign store releases.

Recompute the ID:

```
node -e "const c=require('crypto'),d=Buffer.from(require('fs').readFileSync('public-key.txt','utf8'),'base64');console.log([...c.createHash('sha256').update(d).digest('hex').slice(0,32)].map(x=>String.fromCharCode(97+parseInt(x,16))).join(''))"
```
