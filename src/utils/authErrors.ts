import { FirebaseError } from "firebase/app";

type AuthError = {
  field: "email" | "password" | "root";
  message: string;
};

const AUTH_ERRORS: Record<string, AuthError> = {
  "auth/email-already-in-use": {
    field: "email",
    message: "Bu email zaten kullanılıyor",
  },
  "auth/invalid-email": { field: "email", message: "Geçersiz email adresi" },
  "auth/weak-password": { field: "password", message: "Şifre çok zayıf" },
  "auth/network-request-failed": {
    field: "root",
    message: "İnternet bağlantını kontrol et",
  },
  "auth/too-many-requests": {
    field: "root",
    message: "Çok fazla deneme yaptın, biraz bekle",
  },
};

export const getAuthError = (error: unknown): AuthError =>
  (error instanceof FirebaseError && AUTH_ERRORS[error.code]) || {
    field: "root",
    message: "Bir şeyler ters gitti, tekrar dene",
  };
