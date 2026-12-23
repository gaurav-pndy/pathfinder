import * as Dialog from "@radix-ui/react-dialog";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { toast } from "sonner";
import { GoogleLogo, X } from "@phosphor-icons/react";
import { useUser } from "@/context/UserContext";
import { btn, iconBtn, t } from "@/lib/ui";
import { LogoMark } from "./Logo";

/* Google sign in, same flow as the original: token -> userinfo -> localStorage "user". */
export default function SignInDialog({ open, onOpenChange, onSuccess }) {
  const { setUser } = useUser();

  const login = useGoogleLogin({
    onSuccess: async (tokenInfo) => {
      try {
        const resp = await axios.get(
          `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`,
          { headers: { Authorization: `Bearer ${tokenInfo?.access_token}`, Accept: "application/json" } }
        );
        localStorage.setItem("user", JSON.stringify(resp.data));
        setUser(resp.data);
        onOpenChange(false);
        onSuccess?.(resp.data);
      } catch (e) {
        console.error(e);
        toast.error("Sign in failed. Please try again.");
      }
    },
    onError: (error) => {
      console.log(error);
      toast.error("Sign in failed. Please try again.");
    },
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] animate-fade-in bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-[91] grid w-[min(420px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 animate-dlg-in justify-items-start gap-4 rounded-[20px] bg-s1 p-8 shadow-[inset_0_0_0_1px_var(--color-line),0_40px_80px_rgb(0_0_0/0.5)]"
          aria-describedby="signin-desc"
        >
          <Dialog.Close className={`${iconBtn} absolute top-3 right-3`} aria-label="Close"><X size={18} /></Dialog.Close>
          <LogoMark size={32} />
          <Dialog.Title className={t.h4}>Sign in to Pathfinder</Dialog.Title>
          <p id="signin-desc" className={`${t.body} ${t.muted}`}>Sign in with Google to generate trips and keep them in My trips.</p>
          <button type="button" className={btn("lg", "primary", "w-full")} onClick={() => login()}>
            <GoogleLogo size={20} weight="bold" aria-hidden="true" /> Continue with Google
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
