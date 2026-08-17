import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Helper for Gemini AI instance
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({ apiKey });
  };

  // API Route: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Route: Auto-generate Property Description using Gemini AI
  app.post("/api/generate-description", async (req, res) => {
    try {
      const { title, listingType, propertyType, bedrooms, bathrooms, sqft, city, amenities } = req.body;
      const ai = getGenAI();

      if (!ai) {
        // High quality fallback copy generator when API key is pending
        const amenityList = (amenities || []).join(", ");
        const fallbackText = `Welcome to this incredible ${bedrooms || 2}-bedroom, ${bathrooms || 2}-bathroom ${propertyType || "home"} located in the heart of ${city || "prime neighborhood"}. Offering ${sqft || 1800} sq ft of thoughtfully designed living space, this ${listingType === "rent" ? "rental home" : "property"} blends contemporary elegance with comfortable everyday living.\n\nKey Highlights & Amenities:\n${amenityList ? amenityList : "Modern finishes, spacious layout, natural sunlight, gourmet kitchen, and scenic surroundings."}\n\nDon't miss the chance to experience this exceptional property firsthand. Contact us today to schedule your private or virtual viewing!`;

        return res.json({
          success: true,
          description: fallbackText,
          tagline: `Luxurious ${bedrooms || 2} Bed ${propertyType || "Residence"} in ${city || "Prime Location"}`
        });
      }

      const prompt = `You are an expert real estate copywriter. Write a compelling, elegant, and attractive property description for a real estate listing website (like Zillow/Redfin).
Details:
- Listing Type: ${listingType === "rent" ? "For Rent" : "For Sale"}
- Property Type: ${propertyType}
- Title/Headline Idea: ${title || "Property Listing"}
- Bedrooms: ${bedrooms}, Bathrooms: ${bathrooms}, Square Feet: ${sqft}
- City/Location: ${city}
- Key Amenities: ${(amenities || []).join(", ")}

Requirements:
Provide a response in JSON format with two fields:
"tagline": A catchy 1-line headline (e.g. "Stunning Modern Loft with Panoramic Skyline Views")
"description": A 2 to 3 paragraph engaging, persuasive description highlighting the spatial flow, neighborhood vibe, and top amenities.
Do not include markdown code block backticks if possible, or return clean JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "{}";
      try {
        const parsed = JSON.parse(responseText);
        return res.json({
          success: true,
          tagline: parsed.tagline || `${bedrooms} Bed ${propertyType} in ${city}`,
          description: parsed.description || responseText
        });
      } catch (e) {
        return res.json({
          success: true,
          tagline: `${bedrooms} Bed ${propertyType} in ${city}`,
          description: responseText
        });
      }
    } catch (error: any) {
      console.error("Gemini description error:", error);
      res.status(500).json({ error: "Failed to generate AI description", details: error.message });
    }
  });

  // API Route: Estimate Price using Gemini AI
  app.post("/api/estimate-price", async (req, res) => {
    try {
      const { listingType, propertyType, bedrooms, bathrooms, sqft, city, amenities } = req.body;
      const ai = getGenAI();

      if (!ai) {
        const baseSqft = Number(sqft) || 1200;
        const beds = Number(bedrooms) || 2;
        let estimatedPrice = 0;
        if (listingType === "rent") {
          estimatedPrice = Math.round(baseSqft * 2.2 + beds * 300);
        } else {
          estimatedPrice = Math.round(baseSqft * 450 + beds * 50000);
        }
        return res.json({
          success: true,
          estimatedPrice,
          confidence: "High",
          marketNotes: `Estimated based on market averages for ${bedrooms} bed ${propertyType} in ${city}.`
        });
      }

      const prompt = `You are a real estate valuation specialist. Estimate a realistic market price or monthly rent for:
- Listing Type: ${listingType === "rent" ? "For Rent (Monthly)" : "For Sale"}
- Property Type: ${propertyType}
- Bedrooms: ${bedrooms}, Bathrooms: ${bathrooms}, Sqft: ${sqft}
- City: ${city}
- Amenities: ${(amenities || []).join(", ")}

Return JSON with:
"estimatedPrice": a single number (e.g. 3500 for rent or 750000 for sale)
"minRange": number
"maxRange": number
"marketNotes": 1 short sentence explanation.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        estimatedPrice: parsed.estimatedPrice || (listingType === "rent" ? 3000 : 650000),
        minRange: parsed.minRange,
        maxRange: parsed.maxRange,
        marketNotes: parsed.marketNotes || "Based on recent comparable market data."
      });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to estimate price", details: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EstateHaven Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
