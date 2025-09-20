import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumb() {
  const location = useLocation();
  
  const getBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(segment => segment !== '');
    
    const breadcrumbs = [
      { name: 'Home', path: '/', icon: Home }
    ];
    
    if (pathSegments.length === 0) {
      return breadcrumbs;
    }
    
    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const name = segment.charAt(0).toUpperCase() + segment.slice(1);
      breadcrumbs.push({
        name: name,
        path: currentPath,
        icon: null
      });
    });
    
    return breadcrumbs;
  };
  
  const breadcrumbs = getBreadcrumbs();
  
  // Don't show breadcrumb on home page
  if (location.pathname === '/') {
    return null;
  }
  
  return (
    <nav className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 py-3">
          {breadcrumbs.map((breadcrumb, index) => (
            <React.Fragment key={breadcrumb.path}>
              {index > 0 && (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
              {index === breadcrumbs.length - 1 ? (
                <span className="text-sm font-medium text-gray-900 flex items-center">
                  {breadcrumb.icon && <breadcrumb.icon className="w-4 h-4 mr-1" />}
                  {breadcrumb.name}
                </span>
              ) : (
                <Link
                  to={breadcrumb.path}
                  className="text-sm text-gray-600 hover:text-orange-600 transition-colors flex items-center"
                >
                  {breadcrumb.icon && <breadcrumb.icon className="w-4 h-4 mr-1" />}
                  {breadcrumb.name}
                </Link>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </nav>
  );
}
