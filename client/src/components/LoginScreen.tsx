import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLoginUrl } from "@/const";
import { LogIn, Utensils } from "lucide-react";

interface LoginScreenProps {
  onGuestClick: () => void;
}

export function LoginScreen({ onGuestClick }: LoginScreenProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen gradient-warm flex flex-col items-center justify-center px-4">
      {/* Language Switcher */}
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      {/* Main Content */}
      <div className="w-full max-w-md">
        {/* Logo/Title */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Utensils className="w-12 h-12 text-orange-600" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            {t("app.title")}
          </h1>
          <p className="text-lg text-gray-600">
            {t("app.description")}
          </p>
        </div>

        {/* Auth Options */}
        <div className="space-y-3">
          {/* Google Login */}
          <a href={getLoginUrl()} className="block">
            <Button className="w-full h-12 btn-elegant-secondary border-2 border-gray-300 hover:border-orange-400 transition-colors flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>{t("auth.loginGoogle")}</span>
            </Button>
          </a>

          {/* Apple Login */}
          <a href={getLoginUrl()} className="block">
            <Button className="w-full h-12 btn-elegant-secondary border-2 border-gray-300 hover:border-orange-400 transition-colors flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 13.5c-.91 0-1.82.55-2.25 1.51.93.64 1.54 1.8 1.54 3.02 0 .52-.1 1.01-.27 1.47.77-.29 1.44-.9 1.88-1.63.37-.6.58-1.3.58-2.04 0-2.05-1.53-3.76-3.48-3.76zm-5.5 0c-1.95 0-3.48 1.71-3.48 3.76 0 .74.21 1.44.58 2.04.44.73 1.11 1.34 1.88 1.63-.17-.46-.27-.95-.27-1.47 0-1.22.61-2.38 1.54-3.02-.43-.96-1.34-1.51-2.25-1.51z" />
              </svg>
              <span>{t("auth.loginApple")}</span>
            </Button>
          </a>

          {/* Microsoft Login */}
          <a href={getLoginUrl()} className="block">
            <Button className="w-full h-12 btn-elegant-secondary border-2 border-gray-300 hover:border-orange-400 transition-colors flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" />
              </svg>
              <span>{t("auth.loginMicrosoft")}</span>
            </Button>
          </a>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-orange-50 text-gray-500">{t("auth.or")}</span>
            </div>
          </div>

          {/* Guest Login */}
          <Button
            onClick={onGuestClick}
            className="w-full h-12 bg-white border-2 border-orange-600 text-orange-600 hover:bg-orange-50 transition-colors flex items-center justify-center gap-3 font-semibold"
          >
            <LogIn className="w-5 h-5" />
            <span>{t("auth.continueAsGuest")}</span>
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-8">
          {t("auth.privacyNotice")}
        </p>
      </div>
    </div>
  );
}
