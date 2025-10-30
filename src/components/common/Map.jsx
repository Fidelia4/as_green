import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function ContactMap() {
  const position = [6.3703, 2.3912]; // Coordonnées GPS du lieu (exemple Cotonou)

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-full rounded-md "
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>AS GREEN - Nos bureaux ici</Popup>
      </Marker>
    </MapContainer>
  );
}
