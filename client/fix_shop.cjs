const fs = require('fs');

let content = fs.readFileSync('src/app/shop/page.jsx', 'utf-8');

content = content.replace(
  "const [searchParams, setSearchParams] = useSearchParams();\n  const [searchText, setSearchText] = useState(searchParams.get('search') || '');",
  "const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;\n  const [searchText, setSearchText] = useState(searchParams ? searchParams.get('search') || '' : '');"
);

// I don't even need next/navigation useSearchParams if I just use window.location.search for initial state.
// Wait, `useSearchParams` from `react-router-dom` is imported. `convert.js` will remove `react-router-dom`.
content = content.replace("import { useSearchParams } from 'react-router-dom';", "");

fs.writeFileSync('src/app/shop/page.jsx', content, 'utf-8');
