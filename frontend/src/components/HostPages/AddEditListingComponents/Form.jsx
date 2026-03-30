import { useEffect } from "react";
import "./AddEditListCOMPO.css";
const Form = ({ setmyDict, getmyDict, amenityList }) => {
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

  // Amenity help
  const toggleAmenity = (amenity) => {
    const current = getmyDict.amenities || [];

    if (current.includes(amenity)) {
      // remove it
      setmyDict(
        "amenities",
        current.filter((a) => a !== amenity)
      );
    } else {
      // add it
      setmyDict("amenities", [...current, amenity]);
    }
  };

  const guests =
    getmyDict.guests ?? 
    getmyDict.guest_capacity ?? 
    0; 

  const bedrooms =
    getmyDict.bedrooms ?? 
    getmyDict.bedroom_count ?? 
    0;

  const bathrooms =
    getmyDict.bathrooms ?? 
    getmyDict.bathroom_count ?? 
    0;

  return (
    <form>
      <div class="mb-3">
        <label for="titleInput" class="form-label">
          Title
        </label>
        <input
          type="text"
          class="form-control"
          id="titleInput"
          placeholder="Title"
          value={getmyDict.title}
          onChange={(e) => setmyDict("title", e.target.value)}
        />
      </div>
      {/* Next line */}
      <div class="row g-3">
        <label for="cityInput" class="form-label">
          Address
        </label>
        <div class="col-sm-4">
          <input
            type="text"
            id="cityInput"
            class="form-control"
            placeholder="House Number"
            aria-label="HouseNumber"
            value={getmyDict.houseNumber}
            onChange={(e) => setmyDict("houseNumber", e.target.value)}
          />
        </div>
        <div class="col-sm-4">
          <input
            type="text"
            class="form-control"
            placeholder="Appartment, Suite, etc."
            aria-label="Appartment, Suite, etc."
            value={getmyDict.appartment}
            onChange={(e) => setmyDict("appartment", e.target.value)}
          />
        </div>
        <div class="col-sm-4">
          <input
            type="text"
            class="form-control"
            placeholder="City"
            aria-label="City"
            value={getmyDict.city}
            onChange={(e) => setmyDict("city", e.target.value)}
          />
        </div>
      </div>
      {/* Next line */}
      <div class="row g-3" style={{ marginTop: "10px", marginBottom: "10px" }}>
        
        <div class="col-sm-4">
          <input
            type="text"
            class="form-control"
            placeholder="Country"
            aria-label="Country"
            value={getmyDict.country}
            onChange={(e) => setmyDict("country", e.target.value)}
          />
        </div>

        <div class="col-sm-4">
          <input
            type="text"
            id="cityInput"
            class="form-control"
            placeholder="State/Province"
            aria-label="State/Province"
            value={getmyDict.state}
            onChange={(e) => setmyDict("state", e.target.value)}
          />
        </div>

        <div class="col-sm-4">
          <input
            type="text"
            class="form-control"
            placeholder="Zip"
            aria-label="Zip"
            value={getmyDict.zip}
            onChange={(e) => setmyDict("zip", e.target.value)}
          />
        </div>
      </div>
      {/* Next Line */}
      <div class="row g-3">
        <div class="col-sm-4">
          <label for="priceInput" class="form-label">
            Price
          </label>
          <input
            type="text"
            id="priceInput"
            class="form-control"
            placeholder="$250/night"
            aria-label="Price"
            value={getmyDict.price}
            onChange={(e) => setmyDict("price", e.target.value)}
          />
        </div>
        <div class="col-sm-4 align-items-center">
<label for="bedroomsInput" class="form-label">
            Property Type
          </label>
          <select 
          className="form-select"
          aria-label="Property Type Select"
          value={getmyDict.property_type}
          onChange={(e) => setmyDict("property_type", e.target.value)}
          >
            <option value="">Select Property Type</option>
            <option value="Entire">Entire</option>
            <option value="Private">Private</option>
            <option value="Shared">Shared</option>

          </select>

          {/* End of it here */}
      
         
        </div>
        <div class="col-sm-4">
          <label for="availability" class="form-label">
            Availbability
          </label>
          <div
            id="availability"
            className="d-flex justify-content-center gap-3"
          >
            <input
              type="date"
              className="form-control dateBox"
              value={getmyDict.availability?.startDate || ""}
              onChange={(e) =>
                setmyDict("availability", {
                  ...getmyDict.availability,
                  startDate: e.target.value,
                })
              }
            />{" "}
            to{" "}
            <input
              type="date"
              className="form-control dateBox"
              value={getmyDict.availability?.endDate || ""}
              onChange={(e) =>
                setmyDict("availability", {
                  ...getmyDict.availability,
                  endDate: e.target.value,
                })
              }
            />
          </div>
        </div>
      </div>

        {/* This is where we want to add bedrooms, bathroom and property type */}
        <div class="row g-3" style={{ marginTop: "10px", marginBottom: "10px" }}>
        <div class="col-sm-4">
          <label for="bedroomsInput" class="form-label">
            Bedrooms
          </label>
          <div
            id="bedroomsInput"
            className="d-flex justify-content-center align-items-center gap-3"
          >
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() =>
                setmyDict("bedrooms", Math.max(0, getmyDict.bedrooms - 1))
              }
            >
              -
            </button>
            <span style={{ width: "10px" }}>{bedrooms}</span>
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() => setmyDict("bedrooms", (getmyDict.bedrooms || 0) + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Bathroom */}
        <div class="col-sm-4">
          <label for="bedroomsInput" class="form-label">
            Bathrooms
          </label>
         <div
            id="bathroomInput"
            className="d-flex justify-content-center align-items-center gap-3"
          >
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() =>
                setmyDict("bathrooms", Math.max(0, getmyDict.bathrooms - 1))
              }
            >
              -
            </button>
            <span style={{ width: "10px" }}>{bathrooms}</span>
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() => setmyDict("bathrooms", (getmyDict.bathrooms || 0) + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Property Type */}
        <div class="col-sm-4">

              <label for="guest" class="form-label">
            Guests
          </label>
           <div
            id="guest"
            className="d-flex justify-content-center align-items-center gap-3"
          >
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() =>
                setmyDict("guests", Math.max(0, getmyDict.guests - 1))
              }
            >
              -
            </button>
            <span style={{ width: "10px" }}>{guests}</span>
            <button
              type="button"
              className="btn btn-primary smallButton"
              onClick={() => setmyDict("guests", (getmyDict.guests || 0) + 1)}
            >
              +
            </button>
          </div>
        </div>
       

          </div>

      {/* Next Line */}
      <div class="mb-3" style={{ marginTop: "10px" }}>
        <label for="descriptionInput" class="form-label">
          Description
        </label>
        <textarea
          rows="3"
          class="form-control"
          id="descriptionInput"
          placeholder="Description"
          value={getmyDict.description}
          onChange={(e) => setmyDict("description", e.target.value)}
        ></textarea>
      </div>
      {/* Next Line */}

      <div class="mb-3 d-flex flex-wrap justify-content-center">
        <div class="col-auto">
          <label for="ammenities" class="form-label">
            Ammenities
          </label>
        </div>
      </div>
      {/* Next Line */}

      <div className="amenity-grid">
        {amenityList.map((amenity) => {
          const isSelected = getmyDict.amenities?.includes(amenity);

          return (
            <button
              key={amenity}
              style={{ width: "180px" }}
              type="button"
              className={`btn ammenityBtn ${
                isSelected ? "btn-primary" : "btn-light"
              }`}
              onClick={() => toggleAmenity(amenity)}
            >
              {amenity}
            </button>
          );
        })}
      </div>

      {/* Next line */}
    </form>
  );
};

export default Form;
