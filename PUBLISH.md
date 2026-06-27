# How to publish this marketplace on GitHub

You need a free GitHub account and git installed.

1. Create a new **public** repo on GitHub named: `loansense-india-marketplace`
   (Don't add a README/license — this folder already has them.)

2. In a terminal, from inside this folder:

   ```bash
   git init
   git add .
   git commit -m "LoanSense marketplace v1.0.0 (plugin v0.2.0)"
   git branch -M main
   git remote add origin https://github.com/tabhilash19/loansense-india-marketplace.git
   git push -u origin main
   ```
   (Swap `tabhilash19` for your GitHub username.)

3. Share this one line with anyone who has Claude Code / Cowork:

   ```
   /plugin marketplace add tabhilash19/loansense-india-marketplace
   /plugin install loansense-india@loansense-marketplace
   ```

4. To ship an update later: edit files, bump `version` in
   `plugins/loansense-india/.claude-plugin/plugin.json`, commit, and push.
   Users run `/plugin marketplace update loansense-marketplace`.
