# PROJECT: spec-loop Package Fixes

## Vision
Prepare the spec-loop NPM package for publication by fixing all identified issues.

## Goals
1. Replace all placeholder URLs with actual values
2. Fix the broken test/src configuration
3. Address the misleading "ask" mode bypass claim
4. Add proper error handling and missing CLI features

## Requirements

### Must Have (Critical)
- [ ] Replace `YOUR_USERNAME/spec-loop` with actual GitHub username in:
  - package.json (repository.url, homepage, bugs.url)
  - bin/cli.js (help text, post-init message)
- [ ] Remove `src/` from package.json files array (it doesn't exist)
- [ ] Fix or remove the test script that references non-existent files

### Must Have (Medium)
- [ ] Fix "ask" mode documentation - remove the "skip spec" bypass claim since the hook cannot read user messages
- [ ] Add try/catch error handling around file operations in CLI

### Nice to Have (Minor)
- [ ] Add `--version` / `-v` flag to CLI
- [ ] Consider emoji fallbacks for terminal compatibility

## Technical Constraints
- Maintain Node.js >= 18.0.0 compatibility
- Keep ES modules format
- No new dependencies

## Success Criteria
- `npx spec-loop init` works without errors
- `npx spec-loop --version` displays version
- All URLs in package.json point to valid locations
- No references to non-existent files/directories
- Documentation accurately describes hook behavior

## Decisions
1. **GitHub username**: `greenteasamurai`
2. **Test script**: Remove entirely from package.json

---

STATUS: FINALIZED
