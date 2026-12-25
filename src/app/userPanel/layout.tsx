"use client";
import RoleGuard from "@/components/guards/RoleGuard";
import React from "react";

const UserPanelLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <RoleGuard allowedRoles={["user"]}>
            {children}
        </RoleGuard>
    )
};

export default UserPanelLayout;