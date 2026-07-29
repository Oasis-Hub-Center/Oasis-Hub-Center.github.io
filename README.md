# Oasis website

## Files to upload

Upload these files to the root of the GitHub Pages repository:

- `index.html`
- `styles.css`
- `script.js`
- `favicon.svg`
- `.nojekyll`
- The newest `OasisSetup.exe`

The download button already points to:

```text
./OasisSetup.exe
```

The installer must therefore be named exactly `OasisSetup.exe` and sit beside
`index.html`.

## Create the GitHub Pages account and repository

1. Create the new GitHub account and verify its email address.
2. Choose the final username carefully because it becomes part of the address.
3. Click the `+` menu in GitHub and select **New repository**.
4. Name the repository exactly:

```text
YOUR-USERNAME.github.io
```

For example, an account named `oasis-games` must create:

```text
oasis-games.github.io
```

5. Set the repository to **Public**.
6. Enable **Add a README file**.
7. Create the repository.

## Upload the website

### Easiest method: GitHub website

1. Open the new repository.
2. Select **Add file > Upload files**.
3. Drag in all website files and the latest `OasisSetup.exe`.
4. Commit directly to `main`.

### Better method for future edits: GitHub Desktop

1. Install/open GitHub Desktop and sign into the new account.
2. Select **File > Clone repository**.
3. Clone `YOUR-USERNAME/YOUR-USERNAME.github.io`.
4. Copy all website files and `OasisSetup.exe` into the cloned folder.
5. Enter a summary such as `Publish Oasis website`.
6. Select **Commit to main**.
7. Select **Push origin**.

## Turn on GitHub Pages

1. Open the repository on GitHub.
2. Open **Settings**.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment**, set **Source** to:

```text
Deploy from a branch
```

5. Set the branch to:

```text
main
```

6. Set the folder to:

```text
/(root)
```

7. Select **Save**.
8. Wait for GitHub to finish the first deployment.
9. Open:

```text
https://YOUR-USERNAME.github.io
```

## Replace the installer later

1. Build the newest `OasisSetup.exe`.
2. Delete/replace the old `OasisSetup.exe` in the website repository.
3. Keep the filename exactly the same.
4. Commit and push the replacement.

The website button does not need to be changed.

## Keep it private until launch

GitHub Pages is public. If the site should not be visible yet, keep this local
folder on the computer and do not create/enable the Pages repository until the
games are ready.

## Important Windows warning

A professional website makes the download easier to understand, but it does
not digitally sign the installer. Windows SmartScreen may still warn about a
new or unsigned executable. Removing that warning reliably requires a trusted
code-signing certificate and reputation over time.
