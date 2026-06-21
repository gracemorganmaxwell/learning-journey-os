# GitHub issues bootstrap

If issues are not yet on GitHub, authenticate and run:

```bash
gh auth login
./scripts/bootstrap-github.sh
```

This creates `gracemorganmaxwell/learning-journey-os` (if missing), pushes `main`, and opens issues **L1–L20** with labels.

Local commits already reference `#1`–`#19` in commit messages.
