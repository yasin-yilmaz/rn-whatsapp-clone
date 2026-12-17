import { File } from "expo-file-system";
import { fetch } from "expo/fetch";

const CLOUD_NAME = "dxndqx5vx";
const UPLOAD_PRESET = "rn-whatsapp-clone";

export const uploadImage = async (uri: string) => {
  const formData = new FormData();
  formData.append("file", new File(uri) as unknown as Blob);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData },
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message ?? "Yükleme başarısız");

  return json.secure_url as string;
};
