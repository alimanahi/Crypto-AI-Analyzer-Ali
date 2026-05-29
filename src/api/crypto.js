import { fetchProxyJson } from "./proxy";

export async function getCryptoList() {
  try {
    const data = await fetchProxyJson(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    );

    return data;
  } catch (error) {
    console.error("Error fetching crypto list:", error);
    return [];
  }
}
