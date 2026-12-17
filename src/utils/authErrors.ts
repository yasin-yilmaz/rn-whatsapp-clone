import { FirebaseError } from "firebase/app";

type AuthError = {
  field: "email" | "password" | "root";
  message: string;
};
const AUTH_ERRORS: Record<string, AuthError> = {
  // SIGNUP
  "auth/email-already-in-use": {
    field: "email",
    message: "Bu email zaten kullanılıyor",
  },
  "auth/weak-password": { field: "password", message: "Şifre çok zayıf" },

  // SIGNIN
  "auth/invalid-credential": {
    field: "root",
    message: "Email veya şifre hatalı",
  },
  "auth/user-not-found": { field: "root", message: "Email veya şifre hatalı" },
  "auth/wrong-password": { field: "root", message: "Email veya şifre hatalı" },
  "auth/user-disabled": {
    field: "root",
    message: "Bu hesap devre dışı bırakılmış",
  },

  // BOTH
  "auth/invalid-email": { field: "email", message: "Geçersiz email adresi" },
  "auth/network-request-failed": {
    field: "root",
    message: "İnternet bağlantını kontrol et",
  },
  "auth/too-many-requests": {
    field: "root",
    message: "Çok fazla deneme yaptın, biraz bekle",
  },
  "auth/operation-not-allowed": {
    field: "root",
    message: "Bu giriş yöntemi şu an kapalı",
  },
};

export const getAuthError = (error: unknown): AuthError =>
  (error instanceof FirebaseError && AUTH_ERRORS[error.code]) || {
    field: "root",
    message: "Bir şeyler ters gitti, tekrar dene",
  };
