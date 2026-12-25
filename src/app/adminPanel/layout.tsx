"use client";
import RoleGuard from "@/components/guards/RoleGuard";
import React from "react";

const AdminPanelLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <RoleGuard allowedRoles={["admin"]}>
            {children}
        </RoleGuard>
    );
};

export default AdminPanelLayout;