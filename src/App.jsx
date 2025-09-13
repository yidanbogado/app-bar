import React, { useState, useEffect } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";

export default function App() {
  // Rol y usuario
  const [role, setRole] = useState("mesero");
  const [meseroActual, setMeseroActual] = useState("");
  const [meseroActualIngresado, setMeseroActualIngresado] = useState(false);
  const [nombreMesero, setNombreMesero] = useState("");

  // Menú y pedidos
  const [menu, setMenu] = useState(() => {
    const guardado = localStorage.getItem("menu");
    return guardado ? JSON.parse(guardado) : [];
  });
  const [pedidos, setPedidos] = useState(() => {
    const guardado = localStorage.getItem("pedidos");
    return guardado ? JSON.parse(guardado) : [];
  });

  // Estados varios
  const [nuevoPlato, setNuevoPlato] = useState("");
  const [nuevoTipo, setNuevoTipo] = useState("PRIMER PLATO");
  const [carrito, setCarrito] = useState([]);
  const [mesa, setMesa] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [tabMesero, setTabMesero] = useState("activos");
  const [tabEncargado, setTabEncargado] = useState("activos");

  // Guardar menú y pedidos en LocalStorage automáticamente
  useEffect(() => {
    localStorage.setItem("menu", JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  }, [pedidos]);

  // --- FUNCIONES ---
  const agregarAlMenu = () => {
    if (nuevoPlato.trim()) {
      setMenu([...menu, { id: Date.now(), name: nuevoPlato, tipo: nuevoTipo }]);
      setNuevoPlato("");
    }
  };

  const eliminarDelMenu = (id) => {
    setMenu(menu.filter((plato) => plato.id !== id));
  };

  const agregarAlCarrito = (plato) => {
    if (!mesa || cantidad < 1) {
      alert("Ingrese número de mesa y cantidad");
      return;
    }

    const existente = carrito.find(
      (c) => c.item === plato.name && c.tipo === plato.tipo && c.mesa === mesa
    );

    if (existente) {
      setCarrito(
        carrito.map((c) =>
          c === existente ? { ...c, cantidad: c.cantidad + cantidad } : c
        )
      );
    } else {
      setCarrito([
        ...carrito,
        { id: Date.now(), item: plato.name, tipo: plato.tipo, cantidad, mesa },
      ]);
    }
    setCantidad(1);
  };

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((c) => c.id !== id));
  };

  const enviarCarrito = () => {
    const nuevosPedidos = carrito.map((c) => ({
      ...c,
      estado: "pendiente",
      mesero: meseroActual,
    }));
    setPedidos([...pedidos, ...nuevosPedidos]);
    setCarrito([]);
  };

  const despacharPedido = (id) => {
    setPedidos(
      pedidos.map((p) => (p.id === id ? { ...p, estado: "despachado" } : p))
    );
  };

  // --- FILTROS ---
  const pedidosActivosMesero = pedidos.filter(
    (p) => p.estado !== "despachado" && p.mesero === meseroActual
  );
  const pedidosHistorialMesero = pedidos.filter(
    (p) => p.estado === "despachado" && p.mesero === meseroActual
  );
  const pedidosTodosActivos = pedidos.filter((p) => p.estado !== "despachado");

  const pedidosActivosEncargado = pedidos.filter((p) => p.estado !== "despachado");
  const pedidosHistorialEncargado = pedidos.filter((p) => p.estado === "despachado");

  // --- JSX ---
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Plataforma del Bar</h1>

      {/* Selector de rol */}
      <div className="mb-6 flex gap-4 items-center">
        <label className="font-semibold">Rol:</label>
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            if (e.target.value === "mesero") {
              setMeseroActual("");
              setMeseroActualIngresado(false);
              setNombreMesero("");
            }
          }}
          className="border p-1 rounded"
        >
          <option value="mesero">Mesero</option>
          <option value="encargado">Encargado/Cocina</option>
        </select>
      </div>

      {/* MESERO */}
      {role === "mesero" && !meseroActualIngresado && (
        <div className="mb-4">
          <Input
            value={nombreMesero}
            onChange={(e) => setNombreMesero(e.target.value)}
            placeholder="Ingrese su nombre"
          />
          <Button
            onClick={() => {
              if (nombreMesero.trim() !== "") {
                setMeseroActual(nombreMesero);
                setMeseroActualIngresado(true);
              } else {
                alert("Ingrese un nombre válido");
              }
            }}
          >
            Continuar
          </Button>
        </div>
      )}

      {role === "mesero" && meseroActualIngresado && (
        <div>
          {/* Pestañas */}
          <div className="mb-4 flex gap-1 flex-wrap">
            <button
              className={`px-3 py-1 border ${
                tabMesero === "activos" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setTabMesero("activos")}
            >
              Mis Pedidos Activos
            </button>
            <button
              className={`px-3 py-1 border ${
                tabMesero === "historial" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setTabMesero("historial")}
            >
              Historial
            </button>
            <button
              className={`px-3 py-1 border ${
                tabMesero === "todos" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setTabMesero("todos")}
            >
              Todos los Pedidos
            </button>
          </div>

          {/* Carrito */}
          <div className="mt-4 p-4 border rounded bg-gray-50">
            <h3 className="font-semibold mb-2">Carrito</h3>
            <div className="flex gap-2 mb-2">
              <Input
                value={mesa}
                onChange={(e) => setMesa(e.target.value)}
                placeholder="Número de mesa"
              />
              <Input
                type="number"
                value={cantidad}
                onChange={(e) => setCantidad(parseInt(e.target.value))}
                placeholder="Cantidad"
                min={1}
              />
            </div>

            <h3 className="font-semibold mb-1">PRIMER PLATO</h3>
            {menu
              .filter((m) => m.tipo === "PRIMER PLATO")
              .map((item) => (
                <Card key={item.id} tipo={item.tipo}>
                  <CardContent>
                    {item.name}
                    <Button className="ml-2" onClick={() => agregarAlCarrito(item)}>
                      Agregar
                    </Button>
                  </CardContent>
                </Card>
              ))}

            <h3 className="font-semibold mb-1 mt-4">SEGUNDO PLATO</h3>
            {menu
              .filter((m) => m.tipo === "SEGUNDO PLATO")
              .map((item) => (
                <Card key={item.id} tipo={item.tipo}>
                  <CardContent>
                    {item.name}
                    <Button className="ml-2" onClick={() => agregarAlCarrito(item)}>
                      Agregar
                    </Button>
                  </CardContent>
                </Card>
              ))}

            {/* Resumen del carrito */}
            <div className="mt-4">
              {carrito.length === 0 ? (
                <p>El carrito está vacío</p>
              ) : (
                carrito.map((c) => (
                  <div key={c.id} className="flex justify-between mb-1">
                    <span>
                      Mesa {c.mesa} - {c.tipo} - {c.item} x{c.cantidad}
                    </span>
                    <Button onClick={() => quitarDelCarrito(c.id)}>Quitar</Button>
                  </div>
                ))
              )}
              {carrito.length > 0 && (
                <Button className="mt-2" onClick={enviarCarrito}>
                  Enviar a Cocina
                </Button>
              )}
            </div>
          </div>

          {/* Lista de pedidos según pestaña */}
          <div className="mt-4">
            {tabMesero === "activos" &&
              pedidosActivosMesero.map((p) => (
                <Card key={p.id} tipo={p.tipo} estado={p.estado}>
                  <CardContent>
                    Mesa {p.mesa} - {p.tipo} - {p.item} x{p.cantidad}
                  </CardContent>
                </Card>
              ))}
            {tabMesero === "historial" &&
              pedidosHistorialMesero.map((p) => (
                <Card key={p.id} tipo={p.tipo} estado={p.estado}>
                  <CardContent style={{ backgroundColor: "#f3f4f6", fontStyle: "italic" }}>
                    Mesa {p.mesa} - {p.tipo} - {p.item} x{p.cantidad}
                  </CardContent>
                </Card>
              ))}
            {tabMesero === "todos" &&
              pedidosTodosActivos.map((p) => (
                <Card key={p.id} tipo={p.tipo} estado={p.estado}>
                  <CardContent>
                    Mesa {p.mesa} - {p.tipo} - {p.item} x{p.cantidad} (Mesero: {p.mesero})
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}

      {/* ENCARGADO / COCINA */}
      {role === "encargado" && (
        <div>
          <div className="mb-4">
            <button
              className={`px-3 py-1 rounded-l border ${
                tabEncargado === "activos" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setTabEncargado("activos")}
            >
              Pedidos Activos
            </button>
            <button
              className={`px-3 py-1 rounded-r border ${
                tabEncargado === "historial" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setTabEncargado("historial")}
            >
              Historial
            </button>
          </div>

          {tabEncargado === "activos" &&
            pedidosActivosEncargado.map((p) => (
              <Card key={p.id} tipo={p.tipo} estado={p.estado}>
                <CardContent>
                  Mesa {p.mesa} - {p.tipo} - {p.item} x{p.cantidad} (Mesero: {p.mesero})
                  <Button className="ml-2" onClick={() => despacharPedido(p.id)}>
                    Despacho
                  </Button>
                </CardContent>
              </Card>
            ))}

          {tabEncargado === "historial" &&
            pedidosHistorialEncargado.map((p) => (
              <Card key={p.id} tipo={p.tipo} estado={p.estado}>
                <CardContent style={{ backgroundColor: "#f3f4f6", fontStyle: "italic" }}>
                  Mesa {p.mesa} - {p.tipo} - {p.item} x{p.cantidad} (Mesero: {p.mesero})
                </CardContent>
              </Card>
            ))}

          {/* Agregar y eliminar platos */}
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">Agregar o eliminar Plato del Menú</h2>
            <div className="flex gap-2 mb-4">
              <Input
                value={nuevoPlato}
                onChange={(e) => setNuevoPlato(e.target.value)}
                placeholder="Nombre del plato"
              />
              <select
                className="border p-2 rounded"
                value={nuevoTipo}
                onChange={(e) => setNuevoTipo(e.target.value)}
              >
                <option value="PRIMER PLATO">PRIMER PLATO</option>
                <option value="SEGUNDO PLATO">SEGUNDO PLATO</option>
              </select>
              <Button onClick={agregarAlMenu}>Agregar</Button>
            </div>

            {menu.map((item) => (
              <Card key={item.id} tipo={item.tipo}>
                <CardContent className="flex justify-between items-center">
                  <span>{item.name}</span>
                  <Button onClick={() => eliminarDelMenu(item.id)}>Eliminar</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
