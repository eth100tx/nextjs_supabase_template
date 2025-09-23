"use client";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Database, User, Crown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

type UserRole = "user" | "admin";

export default function ProtectedPage() {
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<UserRole>("user");
  const [dbStatus, setDbStatus] = useState<"connected" | "disconnected" | "checking">("checking");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    checkAuth();
    checkDbStatus();
  }, []);

  const checkAuth = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
      router.push("/");
      return;
    }
    setUser(user);
    setLoading(false);
  };

  const checkDbStatus = async () => {
    try {
      const { data, error } = await supabase.from('information_schema.tables').select('table_name').limit(1);
      setDbStatus(error ? "disconnected" : "connected");
    } catch (error) {
      setDbStatus("disconnected");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const toggleUserRole = () => {
    setUserRole(userRole === "user" ? "admin" : "user");
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Welcome back, {user?.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={toggleUserRole}
              className="flex items-center gap-2"
            >
              {userRole === "admin" ? <Crown className="w-4 h-4" /> : <User className="w-4 h-4" />}
              {userRole === "admin" ? "Admin Mode" : "User Mode"}
            </Button>
            <Button variant="outline" onClick={handleSignOut} className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Role Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {userRole === "admin" ? <Crown className="w-5 h-5" /> : <User className="w-5 h-5" />}
              Current Role
            </CardTitle>
            <CardDescription>
              You are currently viewing as: <Badge variant={userRole === "admin" ? "destructive" : "default"}>{userRole}</Badge>
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Database Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Database Status
            </CardTitle>
            <CardDescription>Connection status to Supabase database</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              {dbStatus === "checking" && (
                <>
                  <div className="animate-pulse w-4 h-4 bg-gray-400 rounded-full"></div>
                  <span>Checking connection...</span>
                </>
              )}
              {dbStatus === "connected" && (
                <>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-green-700 dark:text-green-400">Database Connected</span>
                  <Badge variant="outline" className="text-green-700 border-green-300">Online</Badge>
                </>
              )}
              {dbStatus === "disconnected" && (
                <>
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span className="text-red-700 dark:text-red-400">Database Disconnected</span>
                  <Badge variant="destructive">Offline</Badge>
                </>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={checkDbStatus}
              className="mt-3"
            >
              Refresh Status
            </Button>
          </CardContent>
        </Card>

        {/* User Details */}
        <Card>
          <CardHeader>
            <CardTitle>User Information</CardTitle>
            <CardDescription>Your account details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div><strong>Email:</strong> {user?.email}</div>
              <div><strong>User ID:</strong> {user?.id}</div>
              <div><strong>Last Sign In:</strong> {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "N/A"}</div>
              <div><strong>Created:</strong> {user?.created_at ? new Date(user.created_at).toLocaleString() : "N/A"}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
