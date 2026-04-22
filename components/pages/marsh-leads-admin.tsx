"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { KeyRound, Eye, EyeOff, Download, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type MarshLeadEntry = {
  id: string;
  fullName: string;
  email: string;
  source: string | null;
  createdAt: string | null;
};

export default function MarshLeadsAdmin() {
  const [masterPassword, setMasterPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [leads, setLeads] = useState<MarshLeadEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const { toast } = useToast();

  const authHeaders = {
    "Content-Type": "application/json",
    "x-master-password": masterPassword,
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/eli-admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ masterPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        fetchLeads();
      } else {
        setAuthError("Invalid master password");
      }
    } catch {
      setAuthError("Something went wrong. Please try again.");
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/marsh-leads", {
        headers: authHeaders,
      });
      if (!res.ok) {
        toast({ title: "Failed to load leads", variant: "destructive" });
        return;
      }
      const data = await res.json();
      setLeads(Array.isArray(data) ? data : []);
    } catch {
      toast({ title: "Failed to load leads", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleExportCsv = async () => {
    setExporting(true);
    try {
      const res = await fetch("/api/admin/marsh-leads?format=csv", {
        headers: { "x-master-password": masterPassword },
      });
      if (!res.ok) {
        toast({ title: "Export failed. Please try again.", variant: "destructive" });
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `marsh-leads-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast({ title: "Export failed. Please try again.", variant: "destructive" });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070710] text-white flex flex-col">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <KeyRound className="h-4 w-4 text-white/40" />
          <h1 className="text-sm font-medium text-white/80">Marsh Leads — Admin</h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">
        {!isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-sm mx-auto mt-20"
          >
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <p className="text-white/40 text-sm mb-6">
                  Enter the admin master password to view submitted Marsh leads.
                </p>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Master password"
                    value={masterPassword}
                    onChange={(e) => setMasterPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 pr-10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20"
                    data-testid="input-marsh-admin-pw"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {authError && (
                <p className="text-red-400 text-xs" data-testid="text-marsh-admin-pw-error">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm font-medium transition-colors"
                data-testid="button-marsh-admin-login"
              >
                Authenticate
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-white">Briefing Requests</h2>
                <p className="text-white/40 text-sm mt-0.5">
                  {loading ? "Loading…" : `${leads.length} lead${leads.length !== 1 ? "s" : ""} submitted`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={fetchLeads}
                  disabled={loading}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/50 hover:text-white transition-colors disabled:opacity-40"
                  data-testid="button-marsh-admin-refresh"
                >
                  <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  onClick={handleExportCsv}
                  disabled={exporting || leads.length === 0}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/50 hover:text-white transition-colors disabled:opacity-40"
                  data-testid="button-marsh-admin-export"
                >
                  <Download className="h-3 w-3" />
                  {exporting ? "Exporting…" : "Export CSV"}
                </button>
              </div>
            </div>

            {loading ? (
              <div className="text-white/30 text-sm text-center py-20">Loading leads…</div>
            ) : leads.length === 0 ? (
              <div className="text-white/30 text-sm text-center py-20">No leads submitted yet</div>
            ) : (
              <div className="border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-sm" data-testid="table-marsh-leads">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03]">
                      <th className="text-left px-4 py-3 text-white/40 text-xs font-medium uppercase tracking-wider">
                        Full Name
                      </th>
                      <th className="text-left px-4 py-3 text-white/40 text-xs font-medium uppercase tracking-wider">
                        Email
                      </th>
                      <th className="text-left px-4 py-3 text-white/40 text-xs font-medium uppercase tracking-wider">
                        Source
                      </th>
                      <th className="text-left px-4 py-3 text-white/40 text-xs font-medium uppercase tracking-wider">
                        Submitted
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, i) => (
                      <tr
                        key={lead.id}
                        className={`border-b border-white/5 last:border-0 ${i % 2 === 0 ? "" : "bg-white/[0.015]"}`}
                        data-testid={`lead-row-${lead.id}`}
                      >
                        <td className="px-4 py-3 text-white font-medium">{lead.fullName}</td>
                        <td className="px-4 py-3 text-[#3EA8AE]">{lead.email}</td>
                        <td className="px-4 py-3 text-white/40">{lead.source ?? "—"}</td>
                        <td className="px-4 py-3 text-white/30 text-xs">
                          {lead.createdAt
                            ? new Date(lead.createdAt).toLocaleString()
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}
