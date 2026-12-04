"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutGrid, Send, BookOpen, Globe, Users, BarChart2, 
  Settings, HelpCircle, Bell, ChevronDown, MoreHorizontal, LogOut, User, Menu, X
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { apiClient } from "@/lib/api-client";
import type { AdminProfile } from "@/lib/types";

const Logo = () => (
  <div className="flex items-center gap-2.5 px-2">
    <img
      src="/logo.svg"
      alt="PhishWarden"
      className="h-8 w-8 rounded-lg object-cover"
    />
    <span className="text-lg font-bold text-white tracking-wide">PhishWarden</span>
  </div>
);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isDashboard = pathname === "/dashboard";
  const isCampanas = pathname.includes("/dashboard/campanas");
  const isUsuarios = pathname.includes("/dashboard/usuarios");
  const isPlantillas = pathname.includes("/dashboard/plantillas");
  const isPortales = pathname.includes("/dashboard/portales");
  const isReportes = pathname.includes("/dashboard/reportes");
  const isConfiguracion = pathname.includes("/dashboard/configuracion");
  const isAyuda = pathname.includes("/dashboard/ayuda");

  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [adminUser, setAdminUser] = useState<AdminProfile | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setIsMounted(true);
    const token = localStorage.getItem("token");
    
    if (!token) {
      router.push("/login");
      return;
    }

    const cached = localStorage.getItem("adminProfile");
    if (cached) {
      try {
        setAdminUser(JSON.parse(cached));
      } catch {
        // ignore
      }
    }

    const fetchPerfil = async () => {
      try {
        const data = await apiClient.get<AdminProfile>("/auth/me");
        setAdminUser(data);
        localStorage.setItem("adminProfile", JSON.stringify(data));

        const fullName = data.nombre || data.name || "";
        if (fullName) {
          localStorage.setItem("adminNombre", fullName);
        }

        const resolvedEmpresaId = data.empresaId ?? data.empresa?.id;
        if (resolvedEmpresaId !== undefined && resolvedEmpresaId !== null) {
          localStorage.setItem("empresaId", String(resolvedEmpresaId));
        }

        if (data.empresa?.nombre) {
          localStorage.setItem("nombreEmpresa", data.empresa.nombre);
        }

        const codigo = data.empresa?.codigoAcceso || data.codigoAcceso;
        if (codigo) {
          localStorage.setItem("codigoAcceso", codigo);
        }
      } catch (error) {
        console.error("Error al obtener perfil del admin:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("empresaId");
        localStorage.removeItem("codigoAcceso");
        localStorage.removeItem("adminProfile");
        localStorage.removeItem("adminNombre");
        router.push("/login");
      }
    };

    fetchPerfil();

    const handleSessionUpdate = () => {
      fetchPerfil();
    };
    window.addEventListener("phishwarden-session-updated", handleSessionUpdate);
    return () => {
      window.removeEventListener("phishwarden-session-updated", handleSessionUpdate);
    };
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("empresaId");
    localStorage.removeItem("codigoAcceso");
    localStorage.removeItem("phishWardenUser");
    localStorage.removeItem("adminProfile");
    localStorage.removeItem("adminNombre");
    router.push("/login");
  };

  const nombreAdmin = adminUser?.nombre || adminUser?.name || "Administrador";
  const inicialesAdmin = getInitials(nombreAdmin);
  const nombreEmpresa = adminUser?.empresa?.nombre || "Mi Organización";
  const inicialesEmpresa = nombreEmpresa.substring(0, 2).toUpperCase();

  function getInitials(name: string) {
    const parts = name.split(" ");
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden relative">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] flex-shrink-0 bg-[#283F50] flex flex-col justify-between overflow-y-auto transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="h-20 flex items-center justify-between px-6">
            <Logo />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-6 mb-6">
            <button className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-[#E5A93C] flex items-center justify-center text-xs font-bold text-[#283F50]">
                  {inicialesEmpresa}
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Organización</p>
                  <p className="text-sm text-white font-medium leading-none truncate max-w-[110px]">
                    {nombreEmpresa}
                  </p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
          </div>

          <nav className="px-4 space-y-1">
            <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 mt-4">
              Menú Principal
            </p>
            
            <Link 
              href="/dashboard" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isDashboard 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <LayoutGrid className="h-5 w-5" />
              <span className="text-sm font-medium">Vista general</span>
            </Link>
            
            <Link 
              href="/dashboard/campanas" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isCampanas 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Send className="h-5 w-5" />
              <span className="text-sm font-medium">Gestión de campañas</span>
            </Link>

            <Link 
              href="/dashboard/plantillas" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isPlantillas 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <BookOpen className="h-5 w-5" />
              <span className="text-sm font-medium">Biblioteca de plantillas</span>
            </Link>

            <Link 
              href="/dashboard/portales" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isPortales 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Globe className="h-5 w-5" />
              <span className="text-sm font-medium">Portales simulados</span>
            </Link>

            <Link 
              href="/dashboard/usuarios" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isUsuarios 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Gestión de usuarios</span>
            </Link>

            <Link 
              href="/dashboard/reportes" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isReportes 
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]" 
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <BarChart2 className="h-5 w-5" />
              <span className="text-sm font-medium">Reportes ejecutivos</span>
            </Link>
          </nav>
        </div>

        <div className="p-4">
          <nav className="space-y-1 mb-4">
            <Link 
              href="/dashboard/configuracion" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isConfiguracion
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]"
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Settings className="h-5 w-5" />
              <span className="text-sm font-medium">Configuración</span>
            </Link>
            <Link 
              href="/dashboard/ayuda" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
                isAyuda
                  ? "bg-[#E5A93C]/10 border-[#E5A93C]/20 text-[#E5A93C]"
                  : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <HelpCircle className="h-5 w-5" />
              <span className="text-sm font-medium">Centro de ayuda</span>
            </Link>
          </nav>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full focus:outline-none outline-none">
              <div className="flex items-center justify-between px-4 py-3 hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-left">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                    {inicialesAdmin}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium leading-none truncate max-w-[120px]">
                      {nombreAdmin}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">Administrador</p>
                  </div>
                </div>
                <MoreHorizontal className="h-5 w-5 text-slate-400 hover:text-white transition-colors" />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent 
              className="w-56 bg-[#283F50] border-white/10 text-slate-200 shadow-xl mb-2" 
              align="start" 
              side="top"
            >
              <DropdownMenuItem 
                onClick={() => router.push("/dashboard/perfil")}
                className="hover:bg-white/10 focus:bg-white/10 focus:text-white cursor-pointer py-2.5"
              >
                <User className="mr-2 h-4 w-4" />
                <span className="font-medium">Ver perfil</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="hover:bg-red-500/10 focus:bg-red-500/20 focus:text-red-400 text-red-400 cursor-pointer py-2.5"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span className="font-medium">Cerrar sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 sm:h-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex-shrink-0"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center text-sm min-w-0 truncate">
              <span className="text-slate-400 hidden sm:inline">PhishWarden</span>
              <span className="mx-2 text-slate-300 hidden sm:inline">/</span>
              <span className="font-semibold text-[#283F50] truncate">
                {pathname === "/dashboard/perfil"
                  ? "Mi perfil"
                  : isConfiguracion
                  ? "Configuración"
                  : isAyuda
                  ? "Centro de ayuda"
                  : isCampanas
                  ? "Campañas"
                  : isPortales
                  ? "Portales Simulados"
                  : isPlantillas
                  ? "Plantillas"
                  : isUsuarios
                  ? "Usuarios"
                  : isReportes
                  ? "Reportes ejecutivos"
                  : "Vista general"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <button className="h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}