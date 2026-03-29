import { useState } from "react";

export default function UploadImage() {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setImageUrl(data.imageUrl);
  };

  return (
    <div className="p-6">
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button
        onClick={handleUpload}
        className="ml-2 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Upload
      </button>

      {imageUrl && (
        <div className="mt-4">
          <img src={imageUrl} alt="uploaded" className="w-64 rounded-xl" />
        </div>
      )}
    </div>
  );
}