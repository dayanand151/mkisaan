// import React, { useState } from "react";

// const API_BASE = import.meta.env.VITE_PRODUCTS_API ?? "http://localhost:4002";

// export default function ProductCreate({ onBack }: { onBack: () => void }) {
//   const [title, setTitle] = useState("");
//   const [price, setPrice] = useState<number | string>("");
//   const [description, setDescription] = useState("");
//   const [unit, setUnit] = useState("kg");
//   const [category, setCategory] = useState("general");
//   const [images, setImages] = useState<FileList | null>(null);
//   const [loading, setLoading] = useState(false);

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!title || price === "") return alert("Title and price required");

//     const form = new FormData();
//     form.append("title", title);
//     form.append("price", String(price));
//     form.append("description", description);
//     form.append("unit", unit);
//     form.append("category", category);
//     if (images) Array.from(images).forEach((f) => form.append("images", f));

//     try {
//       setLoading(true);
//       const token = localStorage.getItem("mk_token") || "";
//       const res = await fetch(`${API_BASE}/api/products`, {
//         method: "POST",
//         headers: { Authorization: `Bearer ${token}` },
//         body: form
//       });
//       const data = await res.json();
//       if (!res.ok) return alert(data.message || "Create failed");
//       alert("Product created!");
//       onBack();
//     } catch (e) {
//       console.error(e);
//       alert("Error creating product");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="signup-card-wrap">
//       <div className="signup-card">
//         <h2>Create product</h2>
//         <form onSubmit={submit} className="signup-form">
//           <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} required/></label>
//           <label>Price<input type="number" value={price} onChange={e=>setPrice(e.target.value)} required/></label>
//           <label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)} /></label>
//           <label>Unit
//             <select value={unit} onChange={e=>setUnit(e.target.value)}>
//               <option value="kg">kg</option><option value="ton">ton</option><option value="bag">bag</option>
//             </select>
//           </label>
//           <label>Category
//             <select value={category} onChange={e=>setCategory(e.target.value)}>
//               <option value="general">General</option>
//               <option value="grains">Grains</option>
//               <option value="fruits">Fruits</option>
//               <option value="vegetables">Vegetables</option>
//             </select>
//           </label>
//           <label>Images<input type="file" accept="image/*" multiple onChange={e=>setImages(e.target.files)} /></label>

//           <div className="modal-actions" style={{ marginTop: 16 }}>
//             <button type="button" className="btn btn-outline" onClick={onBack}>Back</button>
//             <button type="submit" className="btn" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }