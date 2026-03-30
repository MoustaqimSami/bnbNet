import "./myproperties.css";
import { Route, useParams } from "react-router";
import { useState, useEffect } from "react";

// Card import
import Card from "../components/HostPages/Cards/Card.jsx";
// Earnings graph import
import EarningsGraph from "../components/EarningsGraph.jsx";
import EditButton from "../components/HostPages/Buttons/EditButton.jsx";
import RemoveButton from "../components/HostPages/Buttons/RemoveButton.jsx";
import useAuth from "../hooks/useAuth.js";
// import ListingCard from "../components/GuestPages/ListingCard/ListingCard.jsx";
// Do not touch this one cause this could mess Sami up

import { useNavigate } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE;

const MyPropertis = () => {
  const { loading, user } = useAuth();

  const [showPopup, setShowPopup] = useState(false);
  const [removePopupID, setRemovePopupID] = useState(-1);

  const navigate = useNavigate();

  const handleAddListing = () => {
    navigate("/handleListing/new");
  };

  const handleEditListing = (id) => {
    navigate(`/handleListing/${id}`);
  };

  const handleRemoveListing = (id) => {
    setRemovePopupID(id);
    setShowPopup(true);
  };

  // CREATE EARNINGS GRAPH DATA
  const createEarnings = (json) => {
    const currentYear = new Date().getFullYear();
    const monthly = Array(12).fill(0);

    json.forEach((entry) => {
      if (entry.year === currentYear) {
        const monthIndex = entry.month - 1;
        monthly[monthIndex] = Number(entry.total_earnings);
      }
    });

    return monthly;
  };

  const [graphData, setGraphData] = useState(null);
  const [propertiesList, setPropertiesList] = useState([]);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      console.warn("No user, cannot load properties");
      return;
    }

    const host_id = user.user_id;

    async function loadProperties() {
      try {
        const res = await fetch(`${API_BASE}/api/properties/${host_id}`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (!res.ok) {
          console.error("Could not load properties");
          return;
        }
        setPropertiesList(data);
      } catch (err) {
        console.error("Error loading properties:", err);
      }
    }

    async function loadEarnings() {
      try {
        const res = await fetch(
          `${API_BASE}/api/properties/earnings/${host_id}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const dataEarnings = await res.json();
        const earnings = createEarnings(dataEarnings);
        setGraphData(earnings);

        if (!res.ok) {
          console.error("Could not load properties");
          return;
        }
      } catch (err) {
        console.error("Error loading properties:", err);
      }
    }

    loadProperties();
    loadEarnings();
  }, [loading, user]);

  // FIXED — auto-refresh UI after deletion with NO LOGIC REMOVED
  const removeListing = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/api/handleListings/${removePopupID}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (res.ok) {
        setPropertiesList((prev) =>
          prev.filter((property) => property.listing_id !== removePopupID)
        );
      }
      

    } catch (err) {
      console.error("Error deleting property:", err);
    }
    setShowPopup(false);
  };

  return (
    <>
      {/* Popup Modal */}
      {showPopup && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5 className="modal-title">Remove property</h5>
              <div className="modal-body">
                <p>Are you sure you want to remove property?</p>
              </div>

              <div className="modal-footer d-flex justify-content-center gap-3">
                <button
                  className="btn btn-danger mt-2"
                  onClick={() => {
                    removeListing();
                  }}
                >
                  Yes
                </button>

                <button
                  className="btn btn-secondary mt-2"
                  onClick={() => setShowPopup(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main container */}
      <div className="myproperties-container">
        <div style={{ width: "80%", margin: "auto" }}>
          <h2 style={{ textAlign: "left" }}>
            {"My Earnings - " + new Date().getFullYear()}
          </h2>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <EarningsGraph
            width={"80vw"}
            height={"30vh"}
            labels={[
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ]}
            data={graphData}
          />
        </div>

        <div style={{ width: "80%", margin: "auto" }}>
          <h2 style={{ textAlign: "left" }}>My Properties</h2>
        </div>

        <div className="d-flex flex-column align-items-center gap-3 mb-4">
          {propertiesList.length === 0 && <p style={{textAlign:"center"}}>No properties yet.</p>}
          {propertiesList.map((property) => (
            <Card
              key={property.listing_id}
              property={property}
              onClick={() => navigate(`/listings/${property.listing_id}`)}
            >
              <div className="d-flex gap-2">
                <RemoveButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveListing(property.listing_id);
                  }}
                />
                <EditButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditListing(property.listing_id);
                  }}
                />
              </div>
            </Card>
          ))}
        </div>

        {/* BUTTON ADD */}
        <div
          className="add-new-listing-button"
          style={{ margin: "auto", color: "white" }}
        >
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              handleAddListing();
            }}
            style={{ marginTop: "5px", color: "white" }}
          >
            Add a New Listing
          </button>
        </div>
      </div>
    </>
  );
};

export default MyPropertis;
