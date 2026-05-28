#!/bin/bash
# scripts/sync-framework.sh

FRAMEWORK_URL="git@gitlab.pxlwidgets.com:internal/wordpress/wordpress-context-framework.git"
TEMP_DIR=".framework-temp"

echo "🔄 Syncing Global Wordpress Context Framework..."

# 1. Clone framework to temp
rm -rf $TEMP_DIR
git clone --depth 1 $FRAMEWORK_URL $TEMP_DIR

# 2. Update Global Instructions (.cursor)
# We delete first to ensure we don't keep "zombie" rules deleted from framework
echo "🧹 Refreshing .cursor..."
rm -rf .cursor
mkdir -p .cursor
cp -r $TEMP_DIR/.cursor/* .cursor/

# 3. Update Global Information (.ai-context)
# Total refresh to ensure standards are exactly as defined in Repo A
echo "🧹 Refreshing .ai-context..."
rm -rf .ai-context
cp -r $TEMP_DIR/.ai-context .ai-context

# 4. Update the AGENTS.md file
# We remove the local one first and copy the fresh version from the framework root
echo "🧹 Refreshing AGENTS.md..."
rm -f AGENTS.md
if [ -f "$TEMP_DIR/AGENTS.md" ]; then
    cp "$TEMP_DIR/AGENTS.md" ./AGENTS.md
fi

# 5. Clean up
rm -rf $TEMP_DIR

echo "✅ Sync complete!"
echo "Framework Brain (.cursor/ & AGENTS.md) and Framework Information (.ai-context/) are updated."
echo "Local Project Context (.project-context/) remains untouched."