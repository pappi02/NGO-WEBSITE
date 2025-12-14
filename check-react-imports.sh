#!/bin/bash
echo "Checking React imports in all components..."

# Check files that use hooks
for file in $(find src -name "*.jsx" -o -name "*.js"); do
  if grep -q "useState\|useEffect\|useContext\|useReducer\|useCallback\|useMemo\|useRef\|useImperativeHandle\|useLayoutEffect\|useDebugValue" "$file"; then
    if ! grep -q "^import.*React\|^import.*from.*'react'" "$file"; then
      echo "❌ Missing React import: $file"
      # Show the lines using hooks
      grep -n "useState\|useEffect" "$file" | head -3
    else
      echo "✅ OK: $file"
    fi
  fi
done
