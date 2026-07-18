import { sendHttpRequest } from "../http/HTTPRequest";

export async function getProductFromServer() {
  const response = await sendHttpRequest("");

  if (response.status == 200) {
    return response.json;
  } else {
    return [];
  }
}
