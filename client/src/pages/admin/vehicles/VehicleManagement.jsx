import React, { useState } from 'react';
import { vehicles as initialVehicles } from "../../../data/vehicles";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import './VehicleManagement.css';

const demoStatus = ['Available','Rented','Maintenance','Available','Available'];
const demoColors = [['#000','#fff','#1E90FF'],['#000','#ff3b30','#fff'],['#000','#fff'],['#000','#aaa','#e8dcc3'],['#fff','#555','#000']];

function VehicleManagement() {
  const [vehicles, setVehicles] = useState(initialVehicles.map((v,i)=>({...v, status: v.status || demoStatus[i % demoStatus.length], colors: demoColors[i % demoColors.length], transmission: v.transmission||'Automatic', fuel: v.fuel||'Petrol', seats: v.seats||5, year: v.year||2023, reg: v.reg||v.registration||('LEA-'+(1000+i)) })));
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editV, setEditV] = useState(null);
  const [deleteV, setDeleteV] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ brand:'', model:'', name:'', category:'Sedan', year:'', price:'', transmission:'Automatic', fuel:'Petrol', seats:'', color:'', reg:'', desc:'', status:'Available', image:'' });

  const total = vehicles.length;
  const available = vehicles.filter(v=>v.status==='Available').length;
  const rented = vehicles.filter(v=>v.status==='Rented').length;
  const maintenance = vehicles.filter(v=>v.status==='Maintenance').length;

  const toggle = (id) => setVehicles(p=>p.map(v=>v.id===id ? {...v, status: v.status==='Available'?'Rented':'Available'} : v));
  const change = (e) => setForm({...form, [e.target.name]: e.target.value});

  const saveVehicle = (e) => {
    e.preventDefault();
    if(!form.brand || !form.model || !form.name || !form.year || !form.price || !form.seats || !form.reg){ setError('Please fill all required fields *'); return; }
    if(Number(form.price) <= 0){ setError('Price must be positive number'); return; }
    if(Number(form.seats) <= 0 || Number(form.year) < 1990 || Number(form.year) > 2027){ setError('Seating / Year is not valid'); return; }
    if(vehicles.some(v=> (v.reg||'').toLowerCase() === form.reg.toLowerCase())){ setError('Registration Number already exists!'); return; }
    const newV = { id: Date.now(), name: form.name, brand: form.brand, model: form.model, category: form.category, year: form.year, pricePerDay: Number(form.price), price: Number(form.price), transmission: form.transmission, fuel: form.fuel, seats: Number(form.seats), color: form.color, reg: form.reg, registration: form.reg, desc: form.desc, description: form.desc, status: form.status, image: form.image || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400', colors: ['#000','#fff'] };
    setVehicles([newV, ...vehicles]); setShowAdd(false);
    setForm({ brand:'', model:'', name:'', category:'Sedan', year:'', price:'', transmission:'Automatic', fuel:'Petrol', seats:'', color:'', reg:'', desc:'', status:'Available', image:'' }); setError(''); setSelected(newV);
  };

  const openEdit = (v) => { setEditV(v); setForm({ brand: v.brand||'', model: v.model||'', name: v.name||'', category: v.category||'Sedan', year: v.year||'', price: v.pricePerDay||v.price||'', transmission: v.transmission||'Automatic', fuel: v.fuel||'Petrol', seats: v.seats||'', color: v.color||'', reg: v.reg||v.registration||'', desc: v.desc||v.description||'', status: v.status||'Available', image: v.image||'' }); };
  const saveEdit = (e) => { e.preventDefault(); if(Number(form.price) <= 0){ setError('Price must be positive'); return; } setVehicles(vehicles.map(v=> v.id===editV.id ? {...v, brand:form.brand, model:form.model, name:form.name, category:form.category, year:form.year, pricePerDay:Number(form.price), price:Number(form.price), transmission:form.transmission, fuel:form.fuel, seats:Number(form.seats), color:form.color, reg:form.reg, registration:form.reg, desc:form.desc, description:form.desc, status:form.status, image: form.image||v.image } : v)); setEditV(null); setError(''); };
  const doDelete = () => { if(deleteV.status==='Rented'){ alert('Cannot delete! This vehicle is currently Rented and has active booking.'); setDeleteV(null); return; } setVehicles(vehicles.filter(v=>v.id!==deleteV.id)); setDeleteV(null); setSelected(null); };

  const filtered = vehicles.filter(v=>{
    const s = (v.name||'').toLowerCase().includes(search.toLowerCase()) || (v.brand||'').toLowerCase().includes(search.toLowerCase());
    const f = filter==='All' || v.status===filter;
    const c = catFilter==='All' || v.category===catFilter;
    return s && f && c;
  });
  const show = selected || filtered[0];

  return (
    <div className="dark-shell">
      <AdminSidebar />
      <main className="dark-main">
        <div className="dark-top">
          <div><h1>Vehicle Management</h1><p>Manage your fleet, monitor vehicle availability, and maintain inventory records.</p></div>
          <div className="top-search">🔍 <input placeholder="Search vehicles..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
          <div className="pills">{['All','Available','Rented','Maintenance'].map(f=><button key={f} className={filter===f?'pill-on':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <div className="bell">🔔<span>2</span></div>
          <div className="admin-user">👤 <b>Admin User</b><small>Administrator</small></div>
        </div>
        <div className="dark-stats">
          <div className="d-card"><span className="d-icon">🚗</span><div><div className="stat-number">{total}</div><small>Total Vehicles</small></div></div>
          <div className="d-card"><span className="d-dot green"></span><div><div className="stat-number">{available}</div><small>Available</small></div></div>
          <div className="d-card"><span className="d-dot blue"></span><div><div className="stat-number">{rented}</div><small>Rented</small></div></div>
          <div className="d-card"><span className="d-dot orange"></span><div><div className="stat-number">{maintenance}</div><small>Under Maintenance</small></div></div>
          <button className="add-dark" onClick={()=>setShowAdd(true)}>+ Add Vehicle</button>
        </div>
        <div style={{display:'flex',gap:'10px',marginBottom:'10px'}}>
          <select value={catFilter} onChange={e=>setCatFilter(e.target.value)} style={{background:'#131c3a',color:'#fff',padding:'8px',borderRadius:'8px',border:'1px solid #2a3a6a'}}><option>All</option><option>Sedan</option><option>SUV</option><option>Sports</option><option>Hatchback</option><option>Luxury</option></select>
          <span style={{color:'#aaa',fontSize:'13px',alignSelf:'center'}}>Filter by Category: {catFilter}</span>
        </div>
        <div className="dark-content">
          <div className="dark-list">
            <div className="list-head"><h3>🚗 Vehicle List</h3><span>Sort by: Newest First ▾</span></div>
            <div className="list-titles"><span>ID | Vehicle</span><span>Category</span><span>Transmission / Fuel</span><span>Price/Day</span><span>Availability</span><span>Status</span><span>Actions</span></div>
            {filtered.length === 0 && <p className="empty">No vehicles found. Try different search.</p>}
            {filtered.map(v=>(
              <div key={v.id} className={`dark-row ${show?.id===v.id?'sel':''}`} onClick={()=>setSelected(v)}>
                <div className="d-veh"><img src={v.image} alt="" onError={e=>e.target.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200'} /><span><small style={{color:'#00E5FF'}}>#{String(v.id).slice(-4)}</small><br/><b>{v.name}</b></span></div>
                <span className={`cat ${v.category}`}>{v.category}</span>
                <span style={{fontSize:'12px',color:'#ccc'}}>{v.transmission}<br/>{v.fuel}</span>
                <span>PKR {v.pricePerDay||v.price}/day</span>
                <label className="toggle" onClick={e=>e.stopPropagation()}><input type="checkbox" checked={v.status==='Available'} onChange={()=>toggle(v.id)} /><span></span></label>
                <span className={`pill2 ${v.status}`}>{v.status}</span>
                <span onClick={e=>e.stopPropagation()} style={{display:'flex',gap:'4px'}}><button className="edit-btn" onClick={()=>openEdit(v)}>✏️ Edit</button><button className="edit-btn" onClick={()=>setDeleteV(v)}>🗑️</button></span>
              </div>
            ))}
            <p className="showing">Showing 1 - {filtered.length} of {total} vehicles</p>
          </div>
          {show && (
            <div className="dark-details">
              <div className="det-head"><h3>Vehicle Details</h3><span onClick={()=>setSelected(null)}>✕</span></div>
              <h2>{show.name}</h2>
              <img src={show.image} alt="" onError={e=>e.target.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400'} />
              <div style={{color:'#ccc',fontSize:'13px',lineHeight:'1.8',marginTop:'10px'}}>
                <p><b style={{color:'#fff'}}>ID:</b> #{String(show.id).slice(-4)} | <b style={{color:'#fff'}}>Registration:</b> {show.reg||show.registration||'N/A'}</p>
                <p><b style={{color:'#fff'}}>Brand:</b> {show.brand||'-'} | <b style={{color:'#fff'}}>Model:</b> {show.model||'-'} | <b style={{color:'#fff'}}>Year:</b> {show.year||'-'}</p>
                <p><b style={{color:'#fff'}}>Category:</b> {show.category} | <b style={{color:'#fff'}}>Transmission:</b> {show.transmission} | <b style={{color:'#fff'}}>Fuel:</b> {show.fuel}</p>
                <p><b style={{color:'#fff'}}>Seats:</b> {show.seats} | <b style={{color:'#fff'}}>Color:</b> {show.color||'-'} | <b style={{color:'#fff'}}>Price:</b> PKR {show.pricePerDay||show.price}/day</p>
                <p><b style={{color:'#fff'}}>Status:</b> {show.status} | <b style={{color:'#fff'}}>Description:</b> {show.desc||show.description||'No description'}</p>
              </div>
              <div className="tabs"><b className="on">Details</b><b>Rental History</b></div>
              <p style={{color:'#aaa', fontSize:'13px'}}>No rental history available for this vehicle yet. Total Rentals: 0 | Damage History: None | Maintenance History: None</p>
              <button className="edit-big" onClick={()=>openEdit(show)}>✏️ Edit Vehicle</button>
            </div>
          )}
        </div>
      </main>
      {showAdd && (
        <div className="modal-bg" onClick={()=>setShowAdd(false)}>
          <form className="modal-box" onClick={e=>e.stopPropagation()} onSubmit={saveVehicle}>
            <h2>Add New Vehicle <span onClick={()=>setShowAdd(false)}>✕</span></h2>
            {error && <p className="form-error">{error}</p>}
            <div className="form-grid">
              <input name="brand" placeholder="Brand *" value={form.brand} onChange={change} />
              <input name="model" placeholder="Model *" value={form.model} onChange={change} />
              <input name="name" placeholder="Vehicle Name *" value={form.name} onChange={change} />
              <select name="category" value={form.category} onChange={change}><option>Sedan</option><option>SUV</option><option>Sports</option><option>Hatchback</option><option>Luxury</option></select>
              <input name="year" type="number" placeholder="Model Year *" value={form.year} onChange={change} />
              <input name="price" type="number" placeholder="Daily Price PKR *" value={form.price} onChange={change} />
              <select name="transmission" value={form.transmission} onChange={change}><option>Automatic</option><option>Manual</option></select>
              <select name="fuel" value={form.fuel} onChange={change}><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option></select>
              <input name="seats" type="number" placeholder="Seating Capacity *" value={form.seats} onChange={change} />
              <input name="color" placeholder="Vehicle Color" value={form.color} onChange={change} />
              <input name="reg" placeholder="Registration Number *" value={form.reg} onChange={change} />
              <input name="image" placeholder="Image URL" value={form.image} onChange={change} />
              <select name="status" value={form.status} onChange={change}><option>Available</option><option>Rented</option><option>Maintenance</option></select>
              <textarea name="desc" placeholder="Description" value={form.desc} onChange={change} />
            </div>
            <div className="form-btns"><button type="button" onClick={()=>setShowAdd(false)}>Cancel</button><button type="submit" className="save-btn">Save Vehicle</button></div>
          </form>
        </div>
      )}
      {editV && (
        <div className="modal-bg" onClick={()=>setEditV(null)}>
          <form className="modal-box" onClick={e=>e.stopPropagation()} onSubmit={saveEdit}>
            <h2>Edit Vehicle <span onClick={()=>setEditV(null)}>✕</span></h2>
            {error && <p className="form-error">{error}</p>}
            <div className="form-grid">
              <input name="brand" placeholder="Brand *" value={form.brand} onChange={change} />
              <input name="model" placeholder="Model *" value={form.model} onChange={change} />
              <input name="name" placeholder="Vehicle Name *" value={form.name} onChange={change} />
              <select name="category" value={form.category} onChange={change}><option>Sedan</option><option>SUV</option><option>Sports</option><option>Hatchback</option><option>Luxury</option></select>
              <input name="year" type="number" placeholder="Model Year *" value={form.year} onChange={change} />
              <input name="price" type="number" placeholder="Daily Price PKR *" value={form.price} onChange={change} />
              <select name="transmission" value={form.transmission} onChange={change}><option>Automatic</option><option>Manual</option></select>
              <select name="fuel" value={form.fuel} onChange={change}><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option></select>
              <input name="seats" type="number" placeholder="Seating" value={form.seats} onChange={change} />
              <input name="color" placeholder="Color" value={form.color} onChange={change} />
              <input name="reg" placeholder="Registration" value={form.reg} onChange={change} />
              <input name="image" placeholder="Image URL" value={form.image} onChange={change} />
              <select name="status" value={form.status} onChange={change}><option>Available</option><option>Rented</option><option>Maintenance</option></select>
              <textarea name="desc" placeholder="Description" value={form.desc} onChange={change} />
            </div>
            <div className="form-btns"><button type="button" onClick={()=>setEditV(null)}>Cancel</button><button type="submit" className="save-btn">Save Changes</button></div>
          </form>
        </div>
      )}
      {deleteV && (
        <div className="modal-bg" onClick={()=>setDeleteV(null)}>
          <div className="modal-box" style={{width:'400px',textAlign:'center'}} onClick={e=>e.stopPropagation()}>
            <h2 style={{justifyContent:'center'}}>Are you sure?</h2>
            <p style={{color:'#aaa',margin:'12px 0'}}>Are you sure you want to delete <b style={{color:'#fff'}}>{deleteV.name}</b> ?</p>
            <div className="form-btns" style={{justifyContent:'center'}}><button onClick={()=>setDeleteV(null)}>Cancel</button><button className="save-btn" style={{background:'#ff3b30'}} onClick={doDelete}>Confirm Delete</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
export default VehicleManagement;