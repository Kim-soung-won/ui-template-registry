"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Route } from "../../shared/utils/utils";

interface SidebarProps {
  routes: Route[];
}

function ChevronIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
        isOpen ? "rotate-90" : "rotate-0"
      }`}
    >
      <path
        fillRule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Menus({ routes }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const initialOpenState: { [key: string]: boolean } = {};
    routes.forEach((route) => {
      if (route.children && pathname.startsWith(route.path)) {
        initialOpenState[route.name] = true;
      }
    });
    setOpenMenus(initialOpenState);
  }, [pathname, routes]);

  const handleToggle = (name: string) => {
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <nav className="w-full h-full p-4 space-y-4">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
        Components
      </h2>

      <ul className="space-y-1">
        {routes.map((route) => (
          <li key={route.name}>
            {route.children ? (
              <>
                <button
                  onClick={() => handleToggle(route.name)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-150"
                >
                  <span className="font-medium capitalize">{route.name}</span>
                  <ChevronIcon isOpen={!!openMenus[route.name]} />
                </button>
                {openMenus[route.name] && (
                  <ul className="pl-4 mt-1 space-y-1">
                    {route.children.map((child) => (
                      <li key={child.name}>
                        <button
                          onClick={() => handleNavigate(child.path)}
                          className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-150 ${
                            pathname === child.path
                              ? "bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300"
                              : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                          }`}
                        >
                          <span className="capitalize">{child.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <button
                onClick={() => handleNavigate(route.path)}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors duration-150 font-medium ${
                  pathname === route.path
                    ? "bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <span className="capitalize">{route.name}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
