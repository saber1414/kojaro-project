import { useAppSelector } from "@/features/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type RoleGuardProps = {
    children: React.ReactNode;
    allowedRoles: string[];
    redirectTo?: string;
}

const RoleGuard = ({
    children,
    allowedRoles,
    redirectTo = "/not-found"
}: RoleGuardProps) => {
    const { isLoading, user } = useAppSelector(state => state.auth);
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (isLoading) return;

        if (!user || !allowedRoles.includes(user.role!)) {
            router.replace(redirectTo)
            return;
        };

        setIsChecking(false)
    }, [user, isLoading, allowedRoles, redirectTo, router]);

    if (isLoading || isChecking) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blueMenu/20 border-t-blueMenu rounded-full animate-spin" />
            </div>
        );
    };

    if (!user || !allowedRoles.includes(user.role!)) {
        return null;
    };

    return <>{ children }</>
};

export default RoleGuard;