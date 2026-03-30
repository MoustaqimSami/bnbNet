import { CgDanger } from "react-icons/cg";
import { useEffect } from "react";  

const RemoveButton = ({onClick})=> {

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

    return <button type="button" onClick={onClick} className="btn btn-danger btn-lg btn-md btn-sm"> <CgDanger/> Remove</button>
} 

export default RemoveButton;