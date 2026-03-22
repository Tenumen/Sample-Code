# Claude Code Sync Test

A minimal project to verify Claude Code synchronization across multiple devices.

## How it works

Each device that runs this project logs its hostname, platform, and timestamp to `sync-log.json`. After syncing via git, you can see which devices have checked in.

## Usage

**Log a sync entry from this device:**
```bash
node index.js
```

**View full sync history:**
```bash
node index.js history
# or
npm run history
```

## Workflow for testing sync

1. Clone / pull the repo on Device A
2. Run `node index.js` — this logs Device A's entry
3. Commit and push `sync-log.json`
4. On Device B, pull the latest changes
5. Run `node index.js` — this appends Device B's entry
6. Run `node index.js history` to see both entries

> `sync-log.json` is intentionally tracked by git so entries accumulate across devices.
