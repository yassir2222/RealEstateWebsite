import fs from "fs";
import imagekit from "../config/imagekit.js";
import Property from "../models/propertymodel.js";

const parseAmenities = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    const trimmed = val.trim();
    // try JSON first, otherwise split by comma
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try { return JSON.parse(trimmed); } catch { /* fallthrough */ }
    }
    return trimmed
      ? trimmed.split(",").map(s => s.replace(/^\s*"?|"?\s*$/g, "")).filter(Boolean)
      : [];
  }
  return [];
};

const addproperty = async (req, res) => {
  try {
    const { title, location, price, beds, baths, sqft, type, availability, description, amenities, phone } = req.body;

    const images = [
      req.files?.image1?.[0],
      req.files?.image2?.[0],
      req.files?.image3?.[0],
      req.files?.image4?.[0],
    ].filter(Boolean);

    const imageUrls = await Promise.all(
      images.map(async (item) => {
        const result = await imagekit.upload({
          file: fs.readFileSync(item.path),
          fileName: item.originalname,
          folder: "Property",
        });
        fs.unlink(item.path, () => {});
        return result.url;
      })
    );

    const product = new Property({
      title,
      location,
      price,
      beds,
      baths,
      sqft,
      type,
      availability,
      description,
      amenities: parseAmenities(amenities),
      image: imageUrls,
      phone,
    });

    await product.save();
    res.json({ message: "Product added successfully", success: true });
  } catch (error) {
    console.log("Error adding product: ", error);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const listproperty = async (req, res) => {
  try {
    const property = await Property.find();
    res.json({ property, success: true });
  } catch (error) {
    console.log("Error listing products: ", error);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const removeproperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.body.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found", success: false });
    }
    return res.json({ message: "Property removed successfully", success: true });
  } catch (error) {
    console.log("Error removing product: ", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const updateproperty = async (req, res) => {
  try {
    const { id } = req.body;
    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ message: "Property not found", success: false });
    }

    // Parse body fields
    const fields = {
      title: req.body.title,
      location: req.body.location,
      price: req.body.price,
      beds: req.body.beds,
      baths: req.body.baths,
      sqft: req.body.sqft,
      type: req.body.type,
      availability: req.body.availability,
      description: req.body.description,
      amenities: parseAmenities(req.body.amenities),
      phone: req.body.phone,
    };

    // Existing images coming from client (kept after deletions)
    let existingImages = [];
    try {
      existingImages = JSON.parse(req.body.existingImages || "[]");
      if (!Array.isArray(existingImages)) existingImages = [];
    } catch {
      existingImages = [];
    }
    if (existingImages.length === 0) existingImages = Array.isArray(property.image) ? property.image : [];

    // Gather uploaded files (if any)
    const files = Object.values(req.files || {}).flat();
    let uploadedUrls = [];
    if (files.length > 0) {
      uploadedUrls = await Promise.all(
        files.map(async (item) => {
          const result = await imagekit.upload({
            file: fs.readFileSync(item.path),
            fileName: item.originalname,
            folder: "Property",
          });
          fs.unlink(item.path, () => {});
          return result.url;
        })
      );
    }

    // Merge and cap to 4
    const finalImages = [...existingImages, ...uploadedUrls].slice(0, 4);

    // Save
    property.set({
      ...fields,
      image: finalImages,
    });

    await property.save();
    res.json({ message: "Property updated successfully", success: true, imageCount: finalImages.length });
  } catch (error) {
    console.log("Error updating product: ", error);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const singleproperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ message: "Property not found", success: false });
    }
    res.json({ property, success: true });
  } catch (error) {
    console.log("Error fetching property:", error);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

export { addproperty, listproperty, removeproperty, updateproperty, singleproperty };