# CSI205TC Question 2 — Personal Webpage

A responsive personal webpage for Xiewang Chuansu, built with plain HTML, CSS,
and JavaScript. It has no external dependencies and is ready for GitHub Pages.

## Local preview

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to the existing repository

Repository: `FireFly20001/Xiewangchuansu_xjtlu`

Upload the **contents** of this directory (`index.html`, `styles.css`, and
`script.js`) to the repository root on the default branch. Do not place them
inside an extra `Question2` directory on GitHub, because GitHub Pages expects
`index.html` at the publishing source root.

Then open **Settings → Pages**, select **Deploy from a branch**, choose the
`main` branch and `/(root)`, and save. The expected project-site URL is:

<https://firefly20001.github.io/Xiewangchuansu_xjtlu/>

GitHub Pages may take a few minutes to build. After deployment, use the public
URL for the required `nslookup`, `ping`, `tracert`, browser developer tools, and
Wireshark tests.
