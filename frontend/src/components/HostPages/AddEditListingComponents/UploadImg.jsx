// import "bootstrap/dist/css/bootstrap.min.css";
import "./AddEditListCOMPO.css";
import { IoCloudUploadOutline } from "react-icons/io5";
import { useRef } from "react";

const UploadImg = ({ isSmall, getURLfunc, setURLfunc }) => {

  const API_BASE = import.meta.env.VITE_API_BASE;

  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Option 1: Preview locally
    const localURL = URL.createObjectURL(file);
    setURLfunc(localURL);

    // Option 2: Upload to backend (example)
    // const formData = new FormData();
    // formData.append("image", file);
    // fetch("/upload", { method: "POST", body: formData })
    //   .then(res => res.json())
    //   .then(data => setURLfunc(data.url))
    //   .catch(err => console.error(err));

    const formData = new FormData();
    formData.append("image", file);


    try {
      const res = await fetch(`${API_BASE}/api/handleListings/upload-image`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const json = await res.json();
      setURLfunc(json.url); // overwrite preview with real URL
    } catch (err) {
      console.error("Image upload failed", err);
      // maybe show an error / revert preview
    }
  };

  return (
    <>
      <div
        className="m_defButton"
        onClick={() => fileInputRef.current.click()}
        style={{
          cursor: "pointer",
          color: "white",
          height: isSmall ? "170px" : "400px",
          width: isSmall ? "170px" : "400px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {getURLfunc === "" ? (
          <>
            <h3>Upload Image</h3>
            <IoCloudUploadOutline
              style={{ transform: "scale(2)", margin: "10px" }}
            />
          </>
        ) : (
          <img className="upload-img" src={getURLfunc} alt="Uploaded" />
        )}

        {/* hidden file input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>
    </>
  );
};

export default UploadImg;
