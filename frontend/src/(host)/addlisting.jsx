import { use, useEffect } from "react";
import "./addlisting.css";
import UploadImg from "../components/HostPages/AddEditListingComponents/UploadImg";
import "./myproperties.css";
import Form from "../components/HostPages/AddEditListingComponents/Form";
import { useNavigate } from "react-router-dom";

import { useState } from "react";
import { useParams } from "react-router-dom";
import useAuth from "../hooks/useAuth";
const API_BASE = import.meta.env.VITE_API_BASE;

const AddListing = () => {
  const { loading, user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-profile-settings";
    document.head.appendChild(link);

    return () => {
      const existing = document.getElementById("bootstrap-profile-settings");
      if (existing) existing.remove();
    };
  }, []);

  const allAmenities = [
    "WiFi",
    "Air Conditioning",
    "Kitchen",
    "Washer",
    "Dryer",
    "Heating",
    "TV",
    "Parking",
    "Pool",
    "Gym",
  ]; // Tell me if you need more amenities, I could not find the discord message

  const editModeID = useParams().id !== "new";
  const [editMode, setEditMode] = useState(editModeID);
  const [errorMessage, setErrorMessage] = useState("");

  if (editModeID) {
  }

  // Time to add the dummy data and use states
  const dummyData = {
    // Add the dummy data for a listing
    pict: ["url1", "url2", "url3", "url4", "url5"], // Pictures
    //TODO
    title: "Cozy Apartment in the City Center", // Need this for title
    // Need this one
    description:
      "A comfortable and modern apartment located in the heart of the city, close to all major attractions and public transport.",
    pricePerNight: 120,
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Washer"],
    availability: {
      startDate: "2024-07-01",
      endDate: "2024-12-31",
    },
    houseNumber: "123",
    appartment: "4B",
    city: "Cityville",
    state: "Stateland",
    country: "Countryland",
    zip: "12345",
    guests: 4,
  };

  // Time to set our form
  const [data, setData] = useState({});

  const [url1, setUrl1] = useState("");
  const [url2, setUrl2] = useState("");
  const [url3, setUrl3] = useState("");
  const [url4, setUrl4] = useState("");
  const [url5, setUrl5] = useState("");

  useEffect(() => {
    if (editMode) {
      // Edit mode
      setEditMode(true);
      // Fetch the data from backend using the id

      async function loadListing() {
        try {
          const res = await fetch(
            `${API_BASE}/api/listings/listing-detail?listingId=${id}`
          );
          const dataFetched = await res.json().catch(() => ({}));

          const listing = {
            ...dataFetched,
            bathrooms: dataFetched.baths,
            houseNumber: dataFetched.house_number,
            appartment: dataFetched.apartment_suite,
            state: dataFetched.state_province,
            zip: dataFetched.postal_code,
            price: dataFetched.price_per_night,
            guests: dataFetched.guest_capacity,
            property_type: dataFetched.propertyType,
          };

          if (!res.ok) {
            setError(listing.error || "Failed to load listing");
          } else {
            // Ensure arrays
            listing.images = Array.isArray(listing.images)
              ? listing.images
              : [];
            listing.amenities = Array.isArray(listing.amenities)
              ? listing.amenities
              : [];
          }
          setData(listing);
          setUrl1(listing.images[0] ?? "");
          setUrl2(listing.images[1] ?? "");
          setUrl3(listing.images[2] ?? "");
          setUrl4(listing.images[3] ?? "");
          setUrl5(listing.images[4] ?? "");
        } catch (err) {
          console.error("Couldn't fetch");
        }
      }
      loadListing();
      // For now, we will use dummy data
    }
  }, []);

  // Time for hte ooga booga JS
  const handleFieldChange = (field, value) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Const handle submit
  const handleSubmit = async () => {
    if (!data.title || data.title.trim() === "") {
      setErrorMessage("Title is required.");
      return;
    }
    if (!data.price || isNaN(data.price) || data.price <= 0) {
      setErrorMessage("Please enter a valid price per night.");
      return;
    }
    if (!data.city || data.city.trim() === "") {
      setErrorMessage("City is required.");
      return;
    }
    if (!data.country || data.country.trim() === "") {
      setErrorMessage("Country is required.");
      return;
    }
    if (!data.zip || data.zip.trim() === "") {
      setErrorMessage("Zip code is required.");
      return;
    }
    if (!data.guests || isNaN(data.guests) || data.guests <= 0) {
      setErrorMessage("Please enter a valid number of guests.");
      return;
    }

    if (!data.description || data.description.trim() === "") {
      setErrorMessage("Description is required.");
      return;
    }

    if (data.bedrooms === 0 || data.bathrooms === 0) {
      setErrorMessage("Please specify at least one bedroom and one bathroom.");
      return;
    }

    if (data.property_type === undefined || data.property_type.trim() === "") {
      setErrorMessage("Property type is required.");
      return;
    }

    setErrorMessage(""); // Clear any previous error messages

    // Additional validation can be added here
    if (editModeID) {
      // Call API to update listing
      try {
        await fetch(`${API_BASE}/api/handleListings/:id`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            listing: {
              listing_id: id,
              host_id: user.user_id,
              title: data.title,
              houseNumber: data.houseNumber,
              apartment: data.appartment,
              country: data.country,
              state: data.state,
              city: data.city,
              zip: data.zip,
              guests: data.guests,
              price: data.price,
              bedrooms: data.bedrooms,
              bathrooms: data.bathrooms,
              property_type: data.property_type,
              description: data.description,
              availability: data.availability,
              amenities: data.amenities,
              pict: data.pict,
            },
          }),
        });
      } catch (e) {
        console.error("Couldn't create listing");
      }
      navigate("/myproperties");
    } else {
      // Call API to create new listing
      try {
        await fetch(`${API_BASE}/api/handleListings/new`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            listing: {
              host_id: user.user_id,
              title: data.title,
              houseNumber: data.houseNumber,
              apartment: data.appartment,
              country: data.country,
              state: data.state,
              city: data.city,
              zip: data.zip,
              guests: data.guests,
              price: data.price,
              bedrooms: data.bedrooms,
              bathrooms: data.bathrooms,
              property_type: data.property_type,
              description: data.description,
              availability: data.availability,
              amenities: data.amenities,
              pict: data.pict,
            },
          }),
        });
      } catch (e) {
        console.error("Couldn't create listing");
      }
      navigate("/myproperties");
    }
  };

  useEffect(() => {
    setData((prev) => ({
      ...prev,
      pict: [url1, url2, url3, url4, url5],
    }));
  }, [url1, url2, url3, url4, url5]);

  return (
    <div className="listingContainer">
      {/* Time for the container for everything */}
      <div className="container" style={{ width: "80%", margin: "auto" }}>
        <div
          className="row justify-content-center align-items-center"
          style={{ marginBottom: "10px", gap: "20px" }} // keeps big image close to small grid
        >
         
          {/* Large image */}
          <div className="col-auto p-0">
            <UploadImg
              isSmall={false}
              getURLfunc={url1}
              setURLfunc={(val) => setUrl1(val)}
            />
          </div>

          {/* Tight 2x2 grid */}
          <div className="col-auto p-0">
            <div className="d-flex flex-column align-items-center">
              <div className="d-flex gap-2">
                <UploadImg
                  isSmall={true}
                  getURLfunc={url2}
                  setURLfunc={setUrl2}
                />
                <UploadImg
                  isSmall={true}
                  getURLfunc={url3}
                  setURLfunc={setUrl3}
                />
              </div>

              <div className="d-flex gap-2 mt-2">
                <UploadImg
                  isSmall={true}
                  getURLfunc={url4}
                  setURLfunc={setUrl4}
                />
                <UploadImg
                  isSmall={true}
                  getURLfunc={url5}
                  setURLfunc={setUrl5}
                />
              </div>
            </div>
          </div>
        </div>

        {/* This is for the form */}
        <Form
          setmyDict={handleFieldChange}
          getmyDict={data}
          amenityList={allAmenities}
        />
        {/* This is for the button */}
        <div
          className="add-new-listing-button"
          style={{
            margin: "auto",
            color: "white",
            paddingBottom: "50px",
            marginTop: "20px",
          }}
        >

 <div>
            <p style={{ textAlign: "center", color: "red" }}>{errorMessage}</p>
          </div>

          <button
            type="button"
            className="btn primary"
            style={{ color: "white", width: "170px" }}
            onClick={() => {
              handleSubmit();
            }}
          >
            {editMode ? "Update Listing" : "Create listing"}
          </button>
        </div>
      </div>
    </div>
  );
};
export default AddListing;
