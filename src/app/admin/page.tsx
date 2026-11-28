import React from "react";
import { isDatabaseConfigured } from "@/db";
import {
  isAdminAuthenticated,
  isAdminPasswordConfigured,
} from "@/lib/admin-auth";
import { getGuestbookData, getMessagesData, getProjectsData } from "@/lib/data";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const passwordConfigured = isAdminPasswordConfigured();
  const dbConfigured = isDatabaseConfigured();

  if (!authenticated) {
    return (
      <AdminDashboard
        authenticated={false}
        passwordConfigured={passwordConfigured}
        dbConfigured={dbConfigured}
        initialProjects={[]}
        messages={[]}
        guestbookCount={0}
      />
    );
  }

  const [projectsData, messagesData, guestbookData] = await Promise.all([
    getProjectsData(),
    getMessagesData(),
    getGuestbookData(),
  ]);

  return (
    <AdminDashboard
      authenticated={true}
      passwordConfigured={passwordConfigured}
      dbConfigured={dbConfigured}
      initialProjects={projectsData.items}
      messages={messagesData.items}
      guestbookCount={guestbookData.entries.length}
    />
  );
}
