# TopoBench Website

This folder is a standalone GitHub Pages site for the TopoBench paper. It is intentionally separated from the LaTeX source so the public website repo can contain only the website.

## Local preview

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a new public GitHub repo for the site, for example `topobench-site`.
2. Copy the contents of this `website/` folder into the root of that repo.
3. Commit and push to the `main` branch.
4. In GitHub, go to `Settings -> Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Select `main` and `/ (root)`.
7. Save and wait for the project page URL to appear.

The site uses only relative paths, so it will work as a project page at `username.github.io/repo-name`.

## Files included

- `index.html`: page structure
- `styles.css`: visual design and responsive layout
- `app.js`: loads content and renders the results table
- `data/`: project copy and table data
- `assets/`: optimized figure used on the page
- `.nojekyll`: disables Jekyll processing on GitHub Pages

## Important note

Do not publish the paper repo itself if you want a clean public website repo. Publish only the contents of this folder in a separate GitHub repository.
