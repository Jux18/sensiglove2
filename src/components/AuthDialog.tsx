import { useState, useEffect } from "react";
import { Eye, EyeOff, Wifi } from "lucide-react";
import ReadAloudButton from "@/components/ReadAloudButton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Lang, t } from "@/lib/translations";
import { loginUser, registerUser, resetAllAccounts } from "@/lib/localAuth";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Lang;
  onAuthenticated?: (email: string) => void;
}

const AuthDialog = ({ open, onOpenChange, lang, onAuthenticated }: AuthDialogProps) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showWifi, setShowWifi] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const T = (k: string) => t(k, lang);

  const isLogin = mode === "login";
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordIsValid = password.length >= 8;
  const canSubmit = emailIsValid && passwordIsValid;

  // Reset wifi popup when main dialog closes
  useEffect(() => {
    if (!open) {
      setShowWifi(false);
      setShowReset(false);
      setResetDone(false);
    }
  }, [open]);

  useEffect(() => {
    setAuthError(null);
  }, [mode, email, password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!canSubmit) return;
    setBusy(true);
    setAuthError(null);
    try {
      if (isLogin) {
        await loginUser(email, password);
      } else {
        await registerUser(email, password);
      }
      onAuthenticated?.(email.trim().toLowerCase());
      setShowWifi(true);
    } catch (err) {
      const code = (err as Error)?.message;
      if (code === "USER_EXISTS") setAuthError(T("authUserExists"));
      else if (code === "NO_USER") setAuthError(T("authNoUser"));
      else if (code === "WRONG_PASSWORD") setAuthError(T("authWrongPassword"));
      else setAuthError(code || "Error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Dialog open={open && !showWifi && !showReset} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-start justify-between gap-3 pr-8">
              <DialogTitle>{isLogin ? T("authLoginTitle") : T("authRegisterTitle")}</DialogTitle>
              <ReadAloudButton
                lang={lang}
                label={isLogin ? T("authLoginTitle") : T("authRegisterTitle")}
                text={`${isLogin ? T("authLoginTitle") : T("authRegisterTitle")}. ${T("authEmail")}. ${T("authPassword")}. ${T("authPasswordPlaceholder")}. ${isLogin ? T("authNoAccount") : T("authHasAccount")} ${isLogin ? T("authSwitchRegister") : T("authSwitchLogin")}.`}
              />
            </div>
            <DialogDescription>
              {isLogin ? T("authNoAccount") : T("authHasAccount")}{" "}
              <button
                type="button"
                onClick={() => setMode(isLogin ? "register" : "login")}
                className="text-primary underline underline-offset-4 hover:opacity-80"
              >
                {isLogin ? T("authSwitchRegister") : T("authSwitchLogin")}
              </button>
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="auth-email" className="block text-sm font-medium">
                {T("authEmail")}
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                placeholder={T("authEmailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={submitted && !emailIsValid}
                aria-describedby="auth-email-error"
                className="w-full rounded-md border-2 border-border bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
              />
              {!emailIsValid && (email.length > 0 || submitted) && (
                <p id="auth-email-error" className="text-sm font-medium text-destructive">
                  {T("authEmailError")}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <label htmlFor="auth-password" className="block text-sm font-medium">
                {T("authPassword")}
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  placeholder={T("authPasswordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={submitted && !passwordIsValid}
                  aria-describedby="auth-password-error"
                  className="w-full rounded-md border-2 border-border bg-background px-3 py-2 pr-12 text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? T("authHidePassword") : T("authShowPassword")}
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
                </button>
              </div>
              {!passwordIsValid && (password.length > 0 || submitted) && (
                <p id="auth-password-error" className="text-sm font-medium text-destructive">
                  {T("authPasswordError")}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={!canSubmit || busy}
              className="w-full rounded-md bg-primary text-primary-foreground font-semibold py-2.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLogin ? T("authLogin") : T("authRegister")}
            </button>
            {authError && (
              <p role="alert" className="text-sm font-medium text-destructive">
                {authError}
              </p>
            )}
            {isLogin && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setShowReset(true); setResetDone(false); }}
                  className="text-sm text-primary underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring rounded"
                >
                  {T("authForgotPassword")}
                </button>
              </div>
            )}
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={showReset} onOpenChange={(o) => { if (!o) { setShowReset(false); setResetDone(false); } }}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-start justify-between gap-3 pr-8">
              <DialogTitle>{T("authResetTitle")}</DialogTitle>
              <ReadAloudButton
                lang={lang}
                label={T("authResetTitle")}
                text={`${T("authResetTitle")}. ${T("authResetDescription")}`}
              />
            </div>
            <DialogDescription>{T("authResetDescription")}</DialogDescription>
          </DialogHeader>

          {resetDone ? (
            <>
              <p role="status" className="text-sm font-medium text-foreground">
                {T("authResetDone")}
              </p>
              <button
                type="button"
                onClick={() => { setShowReset(false); setResetDone(false); setMode("register"); setEmail(""); setPassword(""); setSubmitted(false); }}
                className="w-full rounded-md bg-primary text-primary-foreground font-semibold py-2.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {T("authBackToLogin")}
              </button>
            </>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => { resetAllAccounts(); setResetDone(true); setAuthError(null); }}
                className="w-full rounded-md bg-destructive text-destructive-foreground font-semibold py-2.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {T("authResetButton")}
              </button>
              <button
                type="button"
                onClick={() => setShowReset(false)}
                className="w-full rounded-md border-2 border-border bg-background text-foreground font-semibold py-2.5 hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {T("authResetCancel")}
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showWifi} onOpenChange={(o) => { if (!o) onOpenChange(false); }}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-start justify-between gap-3 pr-8 mb-1">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Wifi size={24} />
                </div>
                <DialogTitle>{T("wifiTitle")}</DialogTitle>
              </div>
              <ReadAloudButton
                lang={lang}
                label={T("wifiTitle")}
                text={`${T("wifiTitle")}. ${T("wifiInstruction")} ${T("wifiNetwork")}: SensiGlove.`}
              />
            </div>
            <DialogDescription>{T("wifiInstruction")}</DialogDescription>
          </DialogHeader>

          <div className="rounded-md border-2 border-border bg-muted px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{T("wifiNetwork")}</span>
            <span className="font-mono font-semibold">SensiGlove</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              window.open("http://192.168.4.1", "_blank", "noopener");
            }}
            className="w-full rounded-md bg-primary text-primary-foreground font-semibold py-2.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {T("wifiDone")}
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AuthDialog;
