const fs = require('fs');

let content = fs.readFileSync('src/app/shop/page.jsx', 'utf-8');

// The file was mangled by replace_file_content, so let me first restore it again
content = fs.readFileSync('src/pages/Shop.jsx', 'utf-8');

// Now apply ALL my fixes manually.
content = `"use client";\n` + content;
content = content.replace("import { Link, useSearchParams } from 'react-router-dom';", "import Link from 'next/link';\nimport { useSearchParams } from 'next/navigation';");

content = content.replace(
  "const [searchParams, setSearchParams] = useSearchParams();",
  "const searchParams = useSearchParams();"
);
content = content.replace(
  "const [searchText, setSearchText] = useState(searchParams.get('search') || '');",
  "const [searchText, setSearchText] = useState(searchParams ? searchParams.get('search') || '' : '');"
);

// fix relative paths
content = content.replace(/(['"])(?:\.\.\/|\.\/)+((?:components|services|utils|context|styles|assets|hooks|pages|routes|lib|data).*?)['"]/g, '$1@/$2$1');

fs.writeFileSync('src/app/shop/page.jsx', content, 'utf-8');
