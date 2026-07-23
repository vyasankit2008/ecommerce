"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  Package,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";

import useAuth from "@/hooks/useAuth";
import { useToast } from "@/context/ToastContext";

export default function Navbar() {
  const { logout, role } = useAuth();
  const pathname = usePathname();
  const { showToast } = useToast();

  const [open, setOpen] = useState(true);

  function handleLogout() {
    logout();
    showToast("Logout successfully 🎉", "success");
  }

  function activeMenu(path: string) {
    return pathname === path
      ? `
      bg-blue-600
      text-white
      shadow-lg
      `
      : `
      hover:bg-gray-800
      text-gray-300
    `;
  }

  return (
    <>
      {/* Mobile Toggle */}

      <button
        onClick={() => setOpen(!open)}
        className="
        fixed
        top-4
        left-4
        z-50
        bg-gray-900
        text-white
        p-2
        rounded-lg
        lg:hidden
        "
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <aside
        className={`
        fixed
        lg:static
        top-0
        left-0
        h-screen
        
        bg-gray-900
        text-white
        
        transition-all
        duration-300
        
        z-40
        
        ${
          open
            ? "w-64 translate-x-0"
            : "w-20 -translate-x-full lg:translate-x-0"
        }

        `}
      >
        {/* Header */}

        <div
          className="
          flex
          items-center
          justify-between
          p-5
          border-b
          border-gray-700
          "
        >
          <div
            className="
            flex
            items-center
            gap-3
            "
          >
            <div
              className="
              bg-blue-600
              p-2
              rounded-lg
              "
            >
              <LayoutDashboard size={22} />
            </div>

            {open && (
              <div>
                <h1
                  className="
                  font-bold
                  text-xl
                  "
                >
                  Ecommerce
                </h1>

                <p
                  className="
                  text-xs
                  text-gray-400
                  "
                >
                  Dashboard
                </p>
              </div>
            )}
          </div>

          {/* Desktop collapse */}

          <button
            onClick={() => setOpen(!open)}
            className="
            hidden
            lg:block
            text-gray-400
            hover:text-white
            "
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Menu */}

        <nav
          className="
          p-4
          flex
          flex-col
          gap-3
          "
        >
          {role === "ADMIN" && (
            <Link
              href="/admin/products"
              className={`
    flex
    items-center
    gap-3
    p-3
    rounded-lg
    transition
    duration-200

    ${activeMenu("/admin/products")}
  `}
            >
              <Package size={20} />

              {open && "Products"}
            </Link>
          )}

          <Link
            href={role === "ADMIN" ? "/admin/orders" : "/orders"}
            className={`
    flex
    items-center
    gap-3
    p-3
    rounded-lg
    transition
    duration-200

    ${activeMenu(role === "ADMIN" ? "/admin/orders" : "/orders")}
  `}
          >
            <ShoppingCart size={20} />

            {open && "Orders"}
          </Link>

          <button
            onClick={handleLogout}
            className="
                flex
                items-center
                gap-3
                text-red-400
                hover:bg-red-900/30
                hover:text-red-300
                p-3
                rounded-lg
                cursor-pointer
                transition
                duration-200
                w-full
            "
          >
            <LogOut
              size={20}
              className="
                group-hover:scale-110
                transition
              "
            />

            {open && "Logout"}
          </button>
        </nav>
      </aside>
    </>
  );
}
