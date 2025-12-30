import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { authQueryOptions } from "../queries";

export type LogoutBtnProps = {
	className?: string;
};
export function LogoutBtn({ className }: LogoutBtnProps) {
	const queryClient = useQueryClient();
	const router = useRouter();
	return (
		<Button
			className={cn(
				"flex w-full cursor-pointer items-center justify-start gap-2 border-0",
				className
			)}
			onClick={async () =>
				await authClient.signOut({
					fetchOptions: {
						onSuccess: async () => {
							queryClient.setQueryData(authQueryOptions().queryKey, null);
							await router.invalidate();
							router.navigate({ to: "/login" });
						},
					},
				})
			}
			variant={"ghost"}
		>
			<LogOut />
			Logout
		</Button>
	);
}
