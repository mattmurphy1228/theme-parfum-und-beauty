import { createAdminApiClient } from "@shopify/admin-api-client";
import dotenv from "dotenv";
import { gql } from "graphql-request";

dotenv.config();

// Create API client
const client = createAdminApiClient({
  storeDomain: "das-parfum-and-beauty.myshopify.com",
  apiVersion: "2025-01",
  accessToken: process.env.ADMIN_API_KEY,
});

// Define available locales
const availableLocales = ["it", "en", "de", "fr", "es", "pl"];

const GET_ALL_PRODUCTS_QUERY = gql`
  query getAllProducts($cursor: String) {
    products(first: 25, after: $cursor) {
      edges {
        node {
          id
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const GET_ALL_COLLECTIONS_QUERY = gql`
  query getAllCollections($cursor: String) {
    collections(first: 25, after: $cursor) {
      edges {
        node {
          id
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

// General GraphQL Queries
const GET_TRANSLATIONS_QUERY = gql`
  query getTranslation($resourceId: ID!, $locale: String!) {
    translatableResource(resourceId: $resourceId) {
      translations(locale: $locale) {
        key
        value
      }
    }
    product(id: $resourceId) {
      handle
    }
    page(id: $resourceId) {
      handle
    }
    article(id: $resourceId) {
      handle
    }
    collection(id: $resourceId) {
      handle
    }
    blog(id: $resourceId) {
      handle
    }
  }
`;

const UPDATE_METAFIELDS_QUERY = gql`
  mutation updateMetafields($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
        key
        value
      }
      userErrors {
        message
      }
    }
  }
`;

// Helper function to build resource IDs dynamically
const buildResourceId = (objectType, numericId) =>
  `gid://shopify/${objectType}/${numericId}`;

// Fetch translation for a specific locale
const fetchTranslationForLocale = async (objectType, numericId, locale) => {
  const resourceId = buildResourceId(objectType, numericId);

  try {
    const { data } = await client.request(GET_TRANSLATIONS_QUERY, {
      variables: {
        resourceId,
        locale,
      },
    });

    // Get the normal handle for the resource type
    const normalHandle = data[objectType.toLowerCase()]?.handle;

    // Look for the translated handle
    const { translations } = data.translatableResource;
    const translatedHandle = translations.find(
      (translation) => translation.key === "handle"
    );

    // Return the translated handle or fallback to the normal handle
    return translatedHandle?.value || normalHandle;
  } catch (error) {
    console.error(
      `Error fetching translation for ${objectType} (locale: ${locale}):`,
      error
    );
    // Return null or handle the error as suitable
    return null;
  }
};

// Fetch handles and translations for all locales
const fetchHandlesAndTranslations = async (objectType, numericId, locales) => {
  // Use `Promise.all` with `map` to process all locales concurrently
  const handleList = await Promise.all(
    locales.map(async (locale) => {
      const handle = await fetchTranslationForLocale(
        objectType,
        numericId,
        locale
      );
      return { [locale]: handle };
    })
  );

  // Merge the individual locale objects into a single object
  return handleList.reduce((acc, curr) => ({ ...acc, ...curr }), {});
};

// Update metafields for the given object type
const updateMetafields = async (objectType, numericId, handleList) => {
  const resourceId = buildResourceId(objectType, numericId);

  try {
    const { data, errors } = await client.request(UPDATE_METAFIELDS_QUERY, {
      variables: {
        metafields: [
          {
            ownerId: resourceId,
            namespace: "custom",
            key: "locale_handle_list",
            value: JSON.stringify(handleList), // Store the handle list as JSON
          },
        ],
      },
    });

    if (errors && errors.length) {
      console.error(
        `Errors updating metafields for ${objectType}:`,
        JSON.stringify(errors, null, 2)
      );
      return;
    }

    console.log(
      `Successfully updated metafields for ${objectType}:`,
      JSON.stringify(data, null, 2)
    );
  } catch (error) {
    console.error(`Error updating metafields for ${objectType}:`, error);
  }
};

const getAllProducts = async () => {
  let allProducts = [];
  let hasNextPage = true;
  let cursor = null;

  while (hasNextPage) {
    const { data, errors } = await client.request(GET_ALL_PRODUCTS_QUERY, {
      variables: { cursor },
    });

    if (errors) {
      console.error(
        "Error fetching products:",
        JSON.stringify(errors, null, 2)
      );
      break;
    }

    if (!data || !data.products) {
      console.error("No products data received");
      break;
    }

    const products = data.products.edges.map((edge) => {
      const fullId = edge.node.id;
      return fullId.split("/").pop();
    });

    allProducts = [...allProducts, ...products];
    hasNextPage = data.products.pageInfo.hasNextPage;
    cursor = data.products.pageInfo.endCursor;

    // Add delay between pagination requests
    if (hasNextPage) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  return allProducts;
};

const getAllCollections = async () => {
  let allCollections = [];
  let hasNextPage = true;
  let cursor = null;

  while (hasNextPage) {
    const { data, errors } = await client.request(GET_ALL_COLLECTIONS_QUERY, {
      variables: { cursor },
    });

    if (errors) {
      console.error(
        "Error fetching collections:",
        JSON.stringify(errors, null, 2)
      );
      break;
    }

    if (!data || !data.collections) {
      console.error("No collections data received");
      break;
    }

    const collections = data.collections.edges.map((edge) => {
      const fullId = edge.node.id;
      return fullId.split("/").pop();
    });

    allCollections = [...allCollections, ...collections];
    hasNextPage = data.collections.pageInfo.hasNextPage;
    cursor = data.collections.pageInfo.endCursor;

    // Add delay between pagination requests
    if (hasNextPage) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  return allCollections;
};

const processProduct = async (productId, objectType) => {
  const handleList = await fetchHandlesAndTranslations(
    objectType,
    productId,
    availableLocales
  );
  await updateMetafields(objectType, productId, handleList);
};

const processBatch = async (collectionIds, objectType) => {
  const BATCH_SIZE = 25;
  const batches = [];

  // Split products into batches of 25
  for (let i = 0; i < collectionIds.length; i += BATCH_SIZE) {
    batches.push(collectionIds.slice(i, i + BATCH_SIZE));
  }

  // Process each batch
  for (const batch of batches) {
    console.log(`Processing batch of ${batch.length} collections ...`);

    // Process products in batch sequentially
    for (const collectionId of batch) {
      await processProduct(collectionId, objectType);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    // Add delay between batches
    if (batch !== batches[batches.length - 1]) {
      console.log("Waiting 5 seconds before processing next batch...");
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
};

// Main script execution
(async () => {
  try {
    const collectionIds = await getAllCollections();
    console.log(`Found ${collectionIds.length} collections to process`);

    await processBatch(collectionIds, "Collection");

    console.log("Completed processing all collections");
  } catch (error) {
    console.error("Error in main execution:", error);
  }
})();
