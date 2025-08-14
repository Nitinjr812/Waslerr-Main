import React, { useState, useEffect, useCallback } from "react";
import { Plus, Trash2, Edit3, ChevronUp, ChevronDown, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

const INITIAL_VERSION = { name: "Basic", price: "", features: [""], r2MusicFile: "" };

const Admin = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    artist: "",
    category: "general",
  });
  const [versions, setVersions] = useState([]);
  const [singleProductPrice, setSingleProductPrice] = useState("");
  const [singleProductR2, setSingleProductR2] = useState("");
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [existingImgs, setExistingImgs] = useState([]);
  const [removedImgs, setRemovedImgs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("create");
  const [editProductId, setEditProductId] = useState(null);
  const [isExpanded, setIsExpanded] = useState(null);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "https://waslerrfields-backend.onrender.com/api/products",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await response.json();
      if (data.success) setProducts(data.products);
      else toast.error("Failed to fetch products");
    } catch (err) {
      toast.error("Failed to fetch products");
    }
  }, []);

  useEffect(() => {
    if (activeTab === "manage") fetchProducts();
  }, [activeTab, fetchProducts]);

  // Inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleVersionChange = (index, field, value) => {
    setVersions((prev) =>
      prev.map((v, i) => (i === index ? { ...v, [field]: value } : v))
    );
  };
  const handleFeatureChange = (versionIndex, featureIndex, value) => {
    setVersions((prev) =>
      prev.map((v, i) =>
        i === versionIndex
          ? { ...v, features: v.features.map((f, fi) => (fi === featureIndex ? value : f)) }
          : v
      )
    );
  };
  const addVersion = () => setVersions([...versions, { ...INITIAL_VERSION, name: "" }]);
  const removeVersion = (index) => setVersions(versions.filter((_, i) => i !== index));
  const addFeature = (versionIndex) => {
    setVersions((prev) =>
      prev.map((v, i) =>
        i === versionIndex ? { ...v, features: [...v.features, ""] } : v
      )
    );
  };
  const removeFeature = (versionIndex, featureIndex) => {
    setVersions((prev) =>
      prev.map((v, i) =>
        i === versionIndex && v.features.length > 1
          ? { ...v, features: v.features.filter((_, fi) => fi !== featureIndex) }
          : v
      )
    );
  };

  // Image handling
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      toast.error("Maximum 5 images allowed");
      return;
    }
    setImages((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPreviews((prev) => [...prev, { url: ev.target.result, name: file.name }]);
      };
      reader.readAsDataURL(file);
    });
  };
  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };
  const removeExistingImg = (idx) => {
    setRemovedImgs((prev) => [...prev, existingImgs[idx].publicId]);
    setExistingImgs((prev) => prev.filter((_, i) => i !== idx));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      artist: "",
      category: "general",
    });
    setVersions([]);
    setSingleProductPrice("");
    setSingleProductR2("");
    setImages([]); setPreviews([]);
    setExistingImgs([]); setRemovedImgs([]);
    setEditProductId(null);
  };

  // SUBMIT
  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (!formData.title || !formData.description || !formData.artist)
        throw new Error("Please fill in all required fields");

      let cleanedVersions = [];
      if (versions.length === 0) {
        if (!singleProductPrice || !singleProductR2)
          throw new Error("Price and R2 music file required for single product");
        cleanedVersions = [{
          name: "Standard",
          price: singleProductPrice,
          r2MusicFile: singleProductR2,
          features: []
        }];
      } else {
        cleanedVersions = versions.filter(v => v.name || v.price || v.r2MusicFile);
        for (let v of cleanedVersions) {
          if (!v.name || !v.price || !v.r2MusicFile) {
            throw new Error("Each version must have a name, price, and R2 music file!");
          }
        }
      }

      if (images.length + existingImgs.length === 0)
        throw new Error("Please add at least one image");

      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("artist", formData.artist);
      data.append("category", formData.category);
      data.append("versions", JSON.stringify(cleanedVersions));
      images.forEach((img) => data.append("images", img));
      if (editProductId && removedImgs.length > 0)
        data.append("removeImages", JSON.stringify(removedImgs));

      const token = localStorage.getItem("token");
      if (!token) throw new Error("Please login first");

      const endpoint = editProductId
        ? `https://waslerrfields-backend.onrender.com/api/products/${editProductId}`
        : "https://waslerrfields-backend.onrender.com/api/products";
      const method = editProductId ? "PUT" : "POST";

      if (editProductId) {
        images.forEach((img) => data.append("newImages", img));
      }

      const response = await fetch(endpoint, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || "Failed to process product");
        alert(result.error || "Failed to process product!");
        return;
      }

      toast.success(`Product ${editProductId ? "updated" : "created"} successfully!`);
      alert("Product " + (editProductId ? "updated" : "created") + " successfully!");

      resetForm();
      setActiveTab("manage");
      await fetchProducts();
    } catch (error) {
      toast.error(error.message);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit
  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      description: product.description,
      artist: product.artist,
      category: product.category,
    });
    setImages([]); setPreviews([]); setRemovedImgs([]);
    setExistingImgs(product.images || []);
    setEditProductId(product._id);

    if (!product.versions || product.versions.length === 0) {
      setVersions([]);
      setSingleProductPrice("");
      setSingleProductR2("");
    } else if (product.versions.length === 1) {
      setVersions([]);
      setSingleProductPrice(product.versions[0].price || "");
      setSingleProductR2(product.versions[0].r2MusicFile || "");
    } else {
      setVersions(
        (product.versions || []).map((v) => ({
          ...INITIAL_VERSION,
          ...v,
          features: v.features && v.features.length ? v.features : [""],
        }))
      );
      setSingleProductPrice("");
      setSingleProductR2("");
    }

    setActiveTab("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
    alert("Ready to edit product: " + product.title);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `https://waslerrfields-backend.onrender.com/api/products/${productId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to delete product");
      toast.success("Product deleted successfully");
      alert("Product deleted!");
      setProducts(products.filter((p) => p._id !== productId));
      await fetchProducts();
    } catch (error) {
      toast.error(error.message);
      alert("Delete error: " + error.message);
    }
  };

  // --------------- UI STARTS -------------------
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-pink-100 text-zinc-900"
      style={{ marginTop: "10vh" }}
    >
      <div className="max-w-5xl mx-auto py-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold flex items-center gap-2 text-amber-900 tracking-tight">
            <Edit3 className="w-8 h-8" /> Product Admin
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setActiveTab("create");
                resetForm();
              }}
              className={`px-4 py-2 rounded-full font-bold ${
                activeTab === "create"
                  ? "bg-blue-700 text-white shadow-lg"
                  : "bg-white border text-blue-700"
              }`}
            >
              Create
            </button>
            <button
              onClick={() => setActiveTab("manage")}
              className={`px-4 py-2 rounded-full font-bold ${
                activeTab === "manage"
                  ? "bg-blue-700 text-white shadow-lg"
                  : "bg-white border text-blue-700"
              }`}
            >
              Manage
            </button>
          </div>
        </header>

        {activeTab === "create" ? (
          <form
            className="bg-white rounded-xl shadow-xl p-8 space-y-8"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="font-bold text-gray-700">Title *</label>
                <input
                  className="w-full p-3 border-b-2 border-blue-200 focus:border-amber-500 outline-none rounded transition"
                  placeholder="Type product title…"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="font-bold text-gray-700">Artist *</label>
                <input
                  className="w-full p-3 border-b-2 border-blue-200 focus:border-amber-500 outline-none rounded transition"
                  placeholder="Creator/Artist name"
                  name="artist"
                  value={formData.artist}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-gray-700">Description *</label>
              <textarea
                className="w-full p-3 border rounded focus:ring-2 focus:ring-amber-400"
                rows={3}
                placeholder="Full description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label className="font-bold text-gray-700">Category</label>
              <select
                className="w-full p-3 border rounded"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="general">General</option>
                <option value="music">Music</option>
                <option value="art">Art</option>
                <option value="photography">Photography</option>
                <option value="digital">Digital</option>
              </select>
            </div>

            {/* Product Versions SWITCH */}
            <div>
              <h2 className="text-xl font-bold mb-4 mt-2">Product Versions</h2>
              {versions.length === 0 ? (
                <>
                  <div className="p-4 border rounded-lg bg-blue-50 flex flex-col gap-4 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="w-full md:w-44 p-2 border-b"
                        placeholder="Price"
                        value={singleProductPrice}
                        onChange={e => setSingleProductPrice(e.target.value)}
                        required
                      />
                      <input
                        placeholder="Cloudflare file key (e.g. songs/my-beat.mp3)"
                        className="flex-1 p-2 border"
                        value={singleProductR2}
                        onChange={e => setSingleProductR2(e.target.value)}
                        required
                      />
                      <span className="text-xs text-blue-600 md:ml-2">[Paste from R2]</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={addVersion}
                    className="mt-3 px-5 py-2 bg-amber-600 rounded-full text-white font-bold"
                  >
                    + Add Version
                  </button>
                  <div className="text-xs text-zinc-700 mt-1">
                    If you need multiple versions, add them. Otherwise fill the above for a single product.
                  </div>
                </>
              ) : (
                <div className="grid gap-4">
                  {versions.map((version, idx) => (
                    <div
                      key={idx}
                      className="p-4 border rounded-lg bg-blue-50 flex flex-col gap-3 shadow-sm"
                    >
                      <div className="flex gap-4 items-center">
                        <input
                          placeholder="Version name (e.g. Basic)"
                          className="flex-1 p-2 border-b"
                          value={version.name}
                          onChange={(e) =>
                            handleVersionChange(idx, "name", e.target.value)
                          }
                          required
                        />
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          className="w-24 p-2 border-b"
                          placeholder="Price"
                          value={version.price}
                          onChange={(e) =>
                            handleVersionChange(idx, "price", e.target.value)
                          }
                          required
                        />
                        {versions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeVersion(idx)}
                            className="text-red-700 px-2"
                            title="Remove version"
                          >
                            <Trash2 />
                          </button>
                        )}
                      </div>
                      <div className="flex gap-2 items-center">
                        <input
                          placeholder="Cloudflare file key (e.g. songs/my-beat.mp3)"
                          className="flex-1 p-2 border"
                          value={version.r2MusicFile}
                          onChange={(e) =>
                            handleVersionChange(idx, "r2MusicFile", e.target.value)
                          }
                          required
                        />
                        <span className="text-xs text-blue-600">[Paste from R2]</span>
                      </div>
                      <div>
                        {version.features.map((f, fi) => (
                          <div className="flex gap-1 my-2 items-center" key={fi}>
                            <input
                              className="flex-1 p-1 border-b"
                              value={f}
                              placeholder="Feature"
                              onChange={(e) =>
                                handleFeatureChange(idx, fi, e.target.value)
                              }
                            />
                            {version.features.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeFeature(idx, fi)}
                                className="text-red-500"
                                title="Remove feature"
                              >
                                <X />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addFeature(idx)}
                          className="mt-1 p-2 text-xs bg-blue-100 text-blue-600 rounded"
                        >
                          Add Feature
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addVersion}
                    className="mt-3 px-5 py-2 bg-amber-600 rounded-full text-white font-bold"
                  >
                    + Add Version
                  </button>
                </div>
              )}
            </div>

            {/* --- IMAGES --- */}
            <div>
              <label className="font-bold text-gray-700 mb-2 block">
                Product Images (max 5):
              </label>
              {/* Existing Images in Edit*/}
              {existingImgs && existingImgs.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-2">
                  {existingImgs.map((img, i) => (
                    <div key={i} className="w-24 h-24 relative">
                      <img
                        src={img.url}
                        alt="existing"
                        className="w-full h-full object-cover rounded border-2 border-amber-300"
                      />
                      <button
                        type="button"
                        className="absolute top-0 right-0 bg-red-700 text-white rounded-full p-1"
                        onClick={() => removeExistingImg(i)}
                        title="Remove this image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* New Uploads */}
              <input
                type="file"
                accept="image/*"
                multiple
                className="mb-2"
                onChange={handleImageChange}
              />
              <div className="flex gap-2 flex-wrap">
                {previews.map((img, i) => (
                  <div key={i} className="w-24 h-24 relative">
                    <img
                      src={img.url}
                      alt="preview"
                      className="w-full h-full object-cover rounded"
                    />
                    <button
                      type="button"
                      className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1"
                      onClick={() => removeImage(i)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 px-8 py-3 bg-blue-700 text-white font-extrabold rounded-lg text-lg hover:bg-blue-800"
            >
              {loading ? (
                <span className="flex gap-1 items-center">
                  <Loader2 className="animate-spin" />
                  Saving…
                </span>
              ) : editProductId ? (
                "Update Product"
              ) : (
                "Create Product"
              )}
            </button>
          </form>
        ) : (
          // ---- MANAGE PRODUCTS TAB -----
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-3">All Products</h2>
            {products.length === 0 && <p>No products found.</p>}
            {products.map((product) => (
              <div
                key={product._id}
                className="border rounded-xl p-5 mb-3 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{product.title}</h3>
                    <p className="text-sm text-gray-500 mb-1">{product.artist}</p>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs mr-2 capitalize">
                      {product.category}
                    </span>
                    <span className="inline-block text-xs text-gray-400">
                      {product.versions.length} version
                      {product.versions.length > 1 && "s"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="p-2 text-amber-700 hover:bg-amber-100 rounded"
                      title="Edit"
                    >
                      <Edit3 />
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Delete"
                    >
                      <Trash2 />
                    </button>
                    <button
                      onClick={() =>
                        setIsExpanded((prev) =>
                          prev === product._id ? null : product._id
                        )
                      }
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="Expand"
                    >
                      {isExpanded === product._id ? <ChevronUp /> : <ChevronDown />}
                    </button>
                  </div>
                </div>
                {isExpanded === product._id && (
                  <div className="mt-3">
                    <div className="text-gray-700">{product.description}</div>
                    {/* Product images at top */}
                    {product.images.length > 0 && (
                      <div className="flex gap-2 my-2">
                        {product.images.map((img, i) => (
                          <img
                            key={i}
                            src={img.url}
                            alt={`img${i}`}
                            className="w-16 h-16 object-cover rounded border"
                          />
                        ))}
                      </div>
                    )}
                    <div className="text-sm">
                      <strong>Versions:</strong>
                      <ul className="list-disc ml-6 mb-1">
                        {product.versions.map((v, vi) => (
                          <li key={vi} className="mb-1">
                            <span className="font-bold">{v.name}</span> – ₹{v.price}
                            <span className="ml-1 text-green-700">
                              {v.r2MusicFile && <>🎵 {v.r2MusicFile}</>}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
