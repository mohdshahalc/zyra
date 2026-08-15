import fs from 'fs';
import path from 'path';

const filesToFix = [
  "src/components/product/ProductCard.jsx",
  "src/components/layout/Footer.jsx",
  "src/components/layout/Navbar.jsx",
  "src/components/home/FeaturedProducts.jsx",
  "src/components/home/Categories.jsx",
  "src/app/shop/page.jsx",
  "src/app/product/[id]/page.jsx",
  "src/app/admin/products/page.jsx",
  "src/app/admin/products/edit/[id]/page.jsx",
  "src/app/admin/layout.jsx",
  "src/app/admin/login/page.jsx",
  "src/app/page.jsx",
  "src/app/about/page.jsx",
  "src/app/contact/page.jsx",
  "src/app/admin/page.jsx",
  "src/app/admin/products/add/page.jsx",
  "src/app/admin/categories/add/page.jsx",
  "src/app/admin/orders/page.jsx"
];

for (const relPath of filesToFix) {
  const absolutePath = path.join(process.cwd(), relPath);
  if (!fs.existsSync(absolutePath)) {
    console.log(`Skipping ${absolutePath}`);
    continue;
  }
  
  let content = fs.readFileSync(absolutePath, 'utf-8');

  // Add "use client";
  if (!content.includes('"use client"') && !content.includes("'use client'")) {
    content = `"use client";\n` + content;
  }

  // Replace react-router-dom imports
  if (content.includes('react-router-dom')) {
    // Collect what we need to import
    let hasLink = false;
    let hasUseNavigate = false;
    let hasUseLocation = false;
    let hasUseParams = false;

    if (content.includes('Link')) hasLink = true;
    if (content.includes('useNavigate')) hasUseNavigate = true;
    if (content.includes('useLocation')) hasUseLocation = true;
    if (content.includes('useParams')) hasUseParams = true;

    // Remove react-router-dom import
    content = content.replace(/import\s+{([^}]+)}\s+from\s+['"]react-router-dom['"];?/g, (match, p1) => {
      return '';
    });

    // Add next imports
    let nextImports = '';
    if (hasLink) {
      nextImports += `import Link from 'next/link';\n`;
    }
    
    let navImports = [];
    if (hasUseNavigate) navImports.push('useRouter');
    if (hasUseLocation) navImports.push('usePathname');
    if (hasUseParams) navImports.push('useParams');

    if (navImports.length > 0) {
      nextImports += `import { ${navImports.join(', ')} } from 'next/navigation';\n`;
    }

    // Insert next imports after first import statement (usually React)
    content = content.replace(/import\s+React.*?;\n/, (match) => {
      return match + nextImports;
    });

    if (!content.includes(nextImports)) {
       // if it didn't match React import, just put it after 'use client';
       content = content.replace(/"use client";\n/, `"use client";\n${nextImports}`);
    }

    // Replace usage
    content = content.replace(/useNavigate\(\)/g, 'useRouter()');
    content = content.replace(/useLocation\(\)/g, 'usePathname()');
    content = content.replace(/location\.pathname/g, 'pathname');
    content = content.replace(/const location = usePathname\(\);/g, 'const pathname = usePathname();');
    
    // Replace <Link to="..."> with <Link href="...">
    content = content.replace(/<Link([^>]+)to=/g, '<Link$1href=');
  }

  // Handle AdminLayout specific changes
  if (relPath.includes('admin/layout.jsx')) {
    content = content.replace(/const AdminLayout = \(\) => {/, 'const AdminLayout = ({ children }) => {');
    content = content.replace(/<Outlet \/>/g, '{children}');
  }

  fs.writeFileSync(absolutePath, content, 'utf-8');
  console.log(`Updated ${relPath}`);
}
