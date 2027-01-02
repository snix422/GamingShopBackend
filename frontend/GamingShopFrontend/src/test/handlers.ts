import { http, HttpResponse } from "msw";
import { leaguesFixture, productsFixture } from "./fixtures";

const API_URL = "https://localhost:7130/api";

export const handlers = [
  http.get(`${API_URL}/products`, () => {
    return HttpResponse.json(productsFixture);
  }),
  http.get(`${API_URL}/products/search`, ({ request }) => {
    const url = new URL(request.url);
    const name = url.searchParams.get("name")?.toLowerCase() ?? "";
    const results = productsFixture.filter((product) =>
      product.name.toLowerCase().includes(name),
    );

    return HttpResponse.json(results);
  }),
  http.get(`${API_URL}/products/:id`, ({ params }) => {
    const product = productsFixture.find((item) => item.id === params.id);
    if (!product) {
      return HttpResponse.json({ message: "Not found" }, { status: 404 });
    }

    return HttpResponse.json(product);
  }),
  http.get(`${API_URL}/league/leagues`, () => {
    return HttpResponse.json(leaguesFixture);
  }),
];
