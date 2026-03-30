import { CiEdit } from "react-icons/ci";
import { useEffect } from "react";  
const EditButton = ({onClick})=> {
useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-host";
    document.head.appendChild(link);

    return () => {
      const existing = document.getElementById("bootstrap-host");
      if (existing) existing.remove();
    };
  }, []);

    return <button onClick={onClick}className="btn btn-secondary btn-lg btn-md btn-sm"> <CiEdit/> Edit</button>
} 

export default EditButton;