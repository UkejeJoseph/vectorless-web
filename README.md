# Vectorless website

Reconstruction of the public `vectorless.store` website, requested by Joseph
Ukeje, who identifies himself as the original project creator. It preserves the
browser-delivered layout, styles, fonts, shader and frontend interactions.
Repository links point to UkejeJoseph and contact links use Joseph's address.

## Run

```powershell
npm run build
npm run preview
```

Open `http://127.0.0.1:4177`. There are no npm dependencies for the static build.
Deploy the project to Vercel with the supplied `vercel.json`.

## Included

- Landing page, self-host instructions, proof, whitepaper, privacy, terms and MCP guide.
- Self-hosted browser-delivered JavaScript, CSS and font assets.
- A static-navigation bridge so internal links work without an RSC server.
- SHA-256 records of the fetched reference assets in `capture-manifest.json`.

## Scope

This is the public website frontend, not the private hosted dashboard or the
original uncompiled Next.js source. The captured scripts preserve their existing
notices. Original benchmark statements are reproduced from the reference; no
new benchmark execution or result is asserted by this reconstruction.

The retrieval backend, model accounts, storage and database are not provisioned
by this website deployment. The copied self-host page describes how to run the
engine independently. Live PDF ingestion and querying require an engine deployment
and a separate application interface.

The source snapshot is documented under `docs/RECONSTRUCTION.md`. Creator and
license notices in the backend repositories remain preserved.
