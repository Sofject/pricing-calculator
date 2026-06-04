import { db } from "../firebase/config";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

/**
 * Interface for the pricing configuration data structure
 */
export interface PricingConfig {
  plans: {
    [key: string]: {
      base: number;
      name: string;
      description: string;
      fullDescription: string;
    };
  };
  connection_fees: {
    description: string;
    tiers: Array<{
      min: number;
      max: number;
      price: number;
    }>;
  };
  transaction_fees: {
    description: string;
    tiers: Array<{
      min: number;
      max: number;
      rate: number;
    }>;
  };
  marketing_email_fees: {
    description: string;
    base_fee: number;
    tiers: Array<{
      threshold: number;
      rate: number;
      volumeCost: number;
      totalCost: number;
      hasBaseFee: boolean;
    }>;
    push_notification_rate: number;
  };
}

export interface PricingMetadata {
  version: string;
  lastUpdated: string;
  sections: string[];
}

// Collection name constant
const COLLECTION_NAME = "pricing_configuration";

/**
 * Fetches a single document from the pricing_configuration collection
 */
export async function fetchPricingDocument<T>(docName: string): Promise<T | null> {
  try {
    const docRef = doc(db, COLLECTION_NAME, docName);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as T;
    } else {
      console.warn(`Document ${docName} not found in ${COLLECTION_NAME}`);
      return null;
    }
  } catch (error) {
    console.error(`Error fetching document ${docName}:`, error);
    throw error;
  }
}

/**
 * Fetches all documents from the pricing_configuration collection
 */
export async function fetchAllPricingData(): Promise<{
  data: Record<string, any>;
  metadata: PricingMetadata | null;
}> {
  try {
    const collectionRef = collection(db, COLLECTION_NAME);
    const querySnapshot = await getDocs(collectionRef);
    
    const data: Record<string, any> = {};
    let metadata: PricingMetadata | null = null;
    
    querySnapshot.forEach((doc) => {
      if (doc.id === "_metadata") {
        metadata = doc.data() as PricingMetadata;
      } else {
        data[doc.id] = doc.data();
      }
    });
    
    return { data, metadata };
  } catch (error) {
    console.error("Error fetching all pricing data:", error);
    throw error;
  }
}

/**
 * Fetches the complete pricing configuration and returns it in a structured format
 */
export async function fetchPricingConfig(): Promise<{
  config: Partial<PricingConfig>;
  metadata: PricingMetadata | null;
  documentStatus: Record<string, boolean>;
}> {
  const documentNames = [
    "plans",
    "connection_fees",
    "transaction_fees",
    "marketing_email_fees",
  ];

  const config: Partial<PricingConfig> = {};
  const documentStatus: Record<string, boolean> = {};

  try {
    // Fetch all documents in parallel
    const results = await Promise.all(
      documentNames.map(async (name) => {
        const data = await fetchPricingDocument(name);
        return { name, data };
      })
    );

    // Process results
    results.forEach(({ name, data }) => {
      documentStatus[name] = data !== null;
      if (data) {
        (config as any)[name] = data;
      }
    });

    // Fetch metadata
    const metadata = await fetchPricingDocument<PricingMetadata>("_metadata");
    documentStatus["_metadata"] = metadata !== null;

    return { config, metadata, documentStatus };
  } catch (error) {
    console.error("Error fetching pricing config:", error);
    throw error;
  }
}
