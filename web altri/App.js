import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zglpsvihwmbxnwtrmsrx.supabase.co';
const supabaseKey = 'sb_publishable_RvnWpEz2RxTEV_B74Qgg_A_wZ0-e0p1'; 
const supabase = createClient(supabaseUrl, supabaseKey);

function App() {
  const [user, setUser] = useState(null); 
  const [pestana, setPestana] = useState('instalar');
  const [misEquipos, setMisEquipos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [loginNombre, setLoginNombre] = useState('');
  const [loginRole, setLoginRole] = useState('technician');
  const [nuevoSN, setNuevoSN] = useState('');
  const [nuevoModelo, setNuevoModelo] = useState('ARCADYAN LIVEBOX 6');

  useEffect(() => {
    if (user) { cargarMochila(); }
  }, [user]);

  async function cargarMochila() {
    setCargando(true);
    const { data, error } = await supabase
      .from('units')
      .select('*')
      .eq('owner', user.name);
    if (!error) { setMisEquipos(data || []); }
    setCargando(false);
  }

  const manejarLogin = (e) => {
    e.preventDefault();
    if (!loginNombre) return alert("Introduce tu nombre");
    setUser({ name: loginNombre, role: loginRole });
  };

  const agregarAlAlmacen = async (e) => {
    e.preventDefault();
    const serialFinal = nuevoSN.trim() === '' ? 'SIN SERIE' : nuevoSN;
    const { error } = await supabase.from('units').insert([
      { 
        item_id: nuevoModelo, 
        serial_number: serialFinal, 
        status: 'En Tecnico', 
        location: 'Almacen', 
        owner: user.name 
      }
    ]);
    if (error) { alert("Error: " + error.message); } 
    else { alert("✅ Guardado"); setNuevoSN(''); cargarMochila(); }
  };

  const inputStyle = { width: '100%', padding: '12px', margin: '8px 0', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' };
  const btnStyle = { width: '100%', padding: '15px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' };

  if (!user) {
    return (
      <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h2>Logística Altri</h2>
        <form onSubmit={manejarLogin}>
          <input style={inputStyle} type="text" placeholder="Tu nombre" value={loginNombre} onChange={(e) => setLoginNombre(e.target.value)} />
          <select style={inputStyle} value={loginRole} onChange={(e) => setLoginRole(e.target.value)}>
            <option value="technician">Técnico</option>
            <option