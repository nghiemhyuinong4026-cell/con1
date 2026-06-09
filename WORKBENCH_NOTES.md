# Consola Workbench Notes

This checkout has been converted into a standalone repository named
`consola-workbench`.

- The upstream GitHub automation and Renovate configuration have been removed.
- The npm package identity is `consola-workbench`.
- The package version includes a workbench suffix: `3.4.2-workbench.1`.
- `src/workbench.ts` exports the standalone build identity for consumers that
  need to distinguish this derived build from the public package.

To publish this repository:

```powershell
git remote add origin https://github.com/<your-account>/consola-workbench.git
git push -u origin main
```

Keep the MIT license file when using or redistributing this derived work.
