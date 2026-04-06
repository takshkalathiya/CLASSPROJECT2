import axios from 'axios';

async function getProducts() {
  try {
    const response = await axios.get("/api/products");
    return response.data;
  } catch (error) {
    console.error("Error fetching Products : ", error);
    return [];
  }
}

export default getProducts;