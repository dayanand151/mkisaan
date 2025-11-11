// import React, { useEffect, useState } from "react";

// const API_BASE = import.meta.env.VITE_PRODUCTS_API ?? "http://localhost:4002";

// type Product = {
//   _id: string;
//   title: string;
//   price: number;
//   images?: string[];
//   category?: string;
//   unit?: string;
//   ownerRole?: string;
// };

// export default function ProductList({ onCreate }: { onCreate: () => void }) {
//   const [items, setItems] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await fetch(`${API_BASE}/api/products`);
//         const data = await res.json();
//         setItems(data.items || []);
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   if (loading) return <div className="signup-card-wrap"><div className="signup-card"><p>Loading...</p></div></div>;

//   return (
//     <div className="signup-card-wrap">
//       <div className="signup-card">
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
//           <h2>Products</h2>
//           <button className="btn" onClick={onCreate}>+ Create</button>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
//           {items.map(p => (
//             <div key={p._id} style={{ background:"#fff", border:"1px solid #eee", borderRadius:12, padding:12, boxShadow:"0 4px 12px rgba(0,0,0,0.06)" }}>
//               {p.images?.[0] && <img src={`${API_BASE}${p.images[0]}`} alt={p.title} style={{ width:"100%", height:140, objectFit:"cover", borderRadius:8, marginBottom:8 }} />}
//               <div style={{ fontWeight:700 }}>{p.title}</div>
//               <div style={{ color:"#333", marginTop:4 }}>₹{p.price} / {p.unit || "kg"}</div>
//               <div style={{ color:"#666", fontSize:12, marginTop:4 }}>{p.category || "general"} • {p.ownerRole || ""}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }