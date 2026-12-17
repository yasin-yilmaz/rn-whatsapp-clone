export type TUserProfile = {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  userId: string;
  photoURL: string | null;
  signupDate: number;
  about: string;
};

export type TAuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};
