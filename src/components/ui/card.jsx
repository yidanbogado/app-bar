import React from "react";

export function Card({ children, tipo, estado }) {
  // Estilo base
  let clases = "p-4 rounded-xl mb-2 transition-all ";

  // Color según tipo
  if (tipo === "PRIMER PLATO") clases += "bg-blue-100";
  if (tipo === "SEGUNDO PLATO") clases += "bg-green-100";

  // Borde y opacidad según estado
  if (estado === "despachado") {
    clases += " opacity-60"; // un poco transparente
  } else {
    // Pedidos activos o en carrito: borde más visible y sombra
    clases += " border-4 border-gray-400 shadow-md hover:scale-105";
  }

  // Mayor contraste para el carrito (opcional)
  if (!estado) {
    clases += " bg-yellow-100 border-yellow-400"; // resalta ítems del carrito
  }

  return <div className={clases}>{children}</div>;
}

export function CardContent({ children }) {
  return <div className="text-gray-700 font-medium">{children}</div>;
}
