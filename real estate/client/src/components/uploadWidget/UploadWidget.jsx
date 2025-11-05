import { useEffect, useRef } from "react";

const UploadWidget = ({ onUploadComplete, folder = "uploads", multiple = false }) => {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!window.cloudinary) return;

    // Create widget only once
    widgetRef.current = window.cloudinary.createUploadWidget(
      {
        cloudName: "dwyucjbjo",
        uploadPreset: "react_uploads",
        sources: ["local", "url", "camera"],
        multiple,
        folder,
        resourceType: "image",
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          onUploadComplete(result.info.secure_url);
        }
      }
    );
  }, [onUploadComplete, folder, multiple]);

  const openWidget = () => {
    if (widgetRef.current) widgetRef.current.open();
  };

  return (
    <button type="button" onClick={openWidget}>
      Upload Image
    </button>
  );
};

export default UploadWidget;



