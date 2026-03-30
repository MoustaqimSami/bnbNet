"use client";

import React, { useState } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";
import "./ListingMap.css";

function ListingMap({ lat = 43.0896, lng = -79.0849, title = "Your listing" }) {
  const NEXT_PUBLIC_GOOGLE_MAPS_API_KEY =
    "AIzaSyC8dHOd5nsn0HE7RkiECfzKn2D7_ZZoMbk";
  const NEXT_PUBLIC_MAP_ID = "dd6eadedf1334ac55530130f";
  const [open, setOpen] = useState(false);
  const position = { lat, lng };

  return (
    <section className="map-section">
      <h2 className="map-title">On the map</h2>

      <div className="map-wrapper">
        <APIProvider apiKey={NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
          <Map
            defaultZoom={15}
            defaultCenter={position}
            mapId={NEXT_PUBLIC_MAP_ID}
            gestureHandling="greedy"
            disableDefaultUI={true}
          >
            <AdvancedMarker position={position} onClick={() => setOpen(true)}>
              <Pin
                background="#00b3b8"
                borderColor="#00b3b8"
                glyphColor="#fff"
              />
            </AdvancedMarker>

            {open && (
              <InfoWindow
                position={position}
                onCloseClick={() => setOpen(false)}
              >
                <div className="map-infowindow">
                  <strong>{title}</strong>
                  <p>Great location for your stay.</p>
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>
    </section>
  );
}

export default ListingMap;
