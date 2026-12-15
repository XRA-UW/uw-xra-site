#!/usr/bin/env bash
#
# Build the site for students.washington.edu/xra/ and upload it over SSH.
# Run from the repo root, in Git Bash on Windows or any POSIX shell:
#
#   ./scripts/deploy-uw.sh                 # build and upload
#   ./scripts/deploy-uw.sh --dry-run       # build only, show what would go up
#
# Login: UW does not let Shared NetIDs (like xra) SSH in directly. An owner or
# administrator of the xra Shared NetID logs in with their PERSONAL NetID
# (password + 2FA) and the script switches to xra with `actas - xra`
# (UW-IT KB0038771). Owners/admins are managed at
# https://uwnetid.washington.edu/manage/ > xra > "Owners and Administrators".
#
# Overridable:
#   XRA_NETID         your personal UW NetID (prompted for if unset)
#   XRA_HOST          default vergil.u.washington.edu
#   XRA_SHARED_NETID  default xra
#   XRA_REMOTE_DIR    default public_html   (relative to xra's home)
#   XRA_SSH_KEY       path to a key for your personal NetID login
#   XRA_REMOTE        user@host to log in as DIRECTLY, skipping actas (only
#                     for an account that is allowed to SSH in itself)
#
# Upload is a tar stream inside a single SSH connection, so you get one
# password + 2FA prompt rather than one per file, and rsync is not required
# (Git Bash does not ship it). Through actas the tarball is base64-encoded
# into the shell script that actas runs, because actas reads that script
# from stdin. It extracts over the top and never deletes, so the
# existing hacktheam/ directory is left untouched. Old hashed assets from
# previous builds accumulate harmlessly; clear them by hand if you care.
#
# Run this in BASH, not PowerShell. On Windows that means Git Bash:
#   bash ./scripts/deploy-uw.sh
# PowerShell cannot execute a .sh file; it hands it to the shell association
# and you get no output and no deploy, which looks like success.
set -euo pipefail

# Node is frequently absent from PATH inside Git Bash even when `npm` works
# fine in PowerShell, because MSYS does not always inherit the Windows user
# PATH the Node installer edits. Fall back to the usual install locations
# rather than failing with a bare "npm: command not found".
if ! command -v npm >/dev/null 2>&1; then
  for d in "$HOME/AppData/Local/Programs/nodejs" "/c/Program Files/nodejs" "/c/Program Files (x86)/nodejs"; do
    if [ -x "$d/npm" ] || [ -x "$d/npm.cmd" ]; then
      PATH="$d:$PATH"
      echo "==> Using Node from $d"
      break
    fi
  done
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm not found. Add Node to PATH, or run from a shell where 'npm -v' works." >&2
  exit 1
fi

HOST="${XRA_HOST:-vergil.u.washington.edu}"
SHARED="${XRA_SHARED_NETID:-xra}"
REMOTE_DIR="${XRA_REMOTE_DIR:-public_html}"
DIRECT_REMOTE="${XRA_REMOTE:-}"
NETID="${XRA_NETID:-}"
SSH_OPTS=()
[ -n "${XRA_SSH_KEY:-}" ] && SSH_OPTS+=(-i "$XRA_SSH_KEY")

DRY_RUN=0
[ "${1:-}" = "--dry-run" ] && DRY_RUN=1

# Ask up front so nobody waits through the build for the prompt.
if [ "$DRY_RUN" = "0" ] && [ -z "$DIRECT_REMOTE" ] && [ -z "$NETID" ]; then
  read -rp "Your personal UW NetID (must be an owner/admin of $SHARED): " NETID
  [ -n "$NETID" ] || { echo "ERROR: no NetID given." >&2; exit 1; }
fi

cd "$(dirname "$0")/.."

echo "==> Building for https://students.washington.edu/xra/"
DEPLOY_PATH=xra VITE_SITE_ORIGIN=https://students.washington.edu npm run build

cp deploy/htaccess dist/.htaccess

echo
echo "==> Payload"
find dist -type f | sed 's|^dist/|  |' | sort
echo "  ($(find dist -type f | wc -l) files, $(du -sh dist | cut -f1))"

# Guard against shipping a build made for the wrong base path.
if ! grep -q '<loc>https://students.washington.edu/xra/</loc>' dist/sitemap.xml 2>/dev/null; then
  echo "ERROR: dist/sitemap.xml is not pointing at the UW origin." >&2
  echo "The build did not pick up DEPLOY_BASE/VITE_SITE_ORIGIN. Not uploading." >&2
  exit 1
fi

if [ "$DRY_RUN" = "1" ]; then
  echo
  echo "Dry run. Nothing uploaded."
  exit 0
fi

echo
if [ -n "$DIRECT_REMOTE" ]; then
  echo "==> Uploading to $DIRECT_REMOTE:~/$REMOTE_DIR (direct login)"
  tar czf - -C dist . \
    | ssh "${SSH_OPTS[@]}" "$DIRECT_REMOTE" \
        "mkdir -p ~/$REMOTE_DIR && tar xzf - -C ~/$REMOTE_DIR && echo '    extracted ok'"
else
  echo "==> Uploading to $SHARED:~/$REMOTE_DIR via $NETID@$HOST + actas"
  echo "    Expect your password and a 2FA (Duo) prompt for $NETID."
  # The script actas runs. It refuses to extract unless it is really running
  # as the shared account, so a failed switch can never unpack the site into
  # your personal home directory.
  remote_script() {
    cat <<EOF
set -e
if [ "\$(id -un)" != "$SHARED" ]; then
  echo "ERROR: actas did not switch to $SHARED (running as \$(id -un)). Nothing extracted." >&2
  exit 1
fi
mkdir -p ~/$REMOTE_DIR
base64 -d <<'__XRA_PAYLOAD__' | tar xzf - -C ~/$REMOTE_DIR
EOF
    tar czf - -C dist . | base64
    echo "__XRA_PAYLOAD__"
    echo "echo \"    extracted ok as \$(id -un) into \$HOME/$REMOTE_DIR\""
  }
  remote_script | ssh "${SSH_OPTS[@]}" "$NETID@$HOST" "actas - $SHARED"
fi

echo
echo "==> Done. Verify:"
echo "    curl -sI https://students.washington.edu/xra/ | head -1"
echo "    curl -s  https://students.washington.edu/xra/sitemap.xml"
